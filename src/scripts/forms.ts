/**
 * Formulaires du site (guide, contact, lettre, SADIA).
 *
 * Sans JavaScript, le formulaire part en POST classique vers form.php
 * et le navigateur vérifie lui-même les champs obligatoires.
 * Avec JavaScript, ce script :
 * - vérifie les champs et affiche les erreurs à côté de chacun ;
 * - envoie le formulaire sans recharger la page ;
 * - redirige vers la page Merci (ou affiche un message, pour la lettre).
 *
 * Les textes viennent de src/content/site/fr.yaml et en.yaml
 * (rubrique « formulaires »), transmis par l'attribut data-messages.
 */

type Code =
  | 'requis'
  | 'email'
  | 'choix'
  | 'consentement'
  | 'telephone'
  | 'longueur'
  | 'envoi'
  | 'limite';

type Messages = Record<Code | 'resume' | 'envoiEnCours' | 'succes', string>;

interface Reponse {
  ok: boolean;
  redirect?: string;
  errors?: Record<string, Code>;
  error?: Code;
}

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isPhone(value: string): boolean {
  if (!/^[+()\d\s.-]+$/.test(value)) return false;
  const digits = value.replace(/\D/g, '').length;
  return digits >= 8 && digits <= 15;
}

function controlsOf(field: Element): Control[] {
  return [...field.querySelectorAll<Control>('input:not([type="hidden"]), select, textarea')];
}

/** Renvoie le code d'erreur d'un champ, ou null s'il est correct. */
function check(field: Element): Code | null {
  const controls = controlsOf(field);
  const first = controls[0];
  if (!first) return null;

  if (first instanceof HTMLInputElement && first.type === 'radio') {
    const required = controls.some((c) => c.required);
    const checked = controls.some((c) => (c as HTMLInputElement).checked);
    return required && !checked ? 'choix' : null;
  }
  if (first instanceof HTMLInputElement && first.type === 'checkbox') {
    return first.required && !first.checked ? 'consentement' : null;
  }

  const value = first.value.trim();
  if (!value) {
    if (!first.required) return null;
    return first instanceof HTMLSelectElement ? 'choix' : 'requis';
  }
  if (first.type === 'email' && !EMAIL.test(value)) return 'email';
  if (first.type === 'tel' && !isPhone(value)) return 'telephone';
  if (!(first instanceof HTMLSelectElement) && first.maxLength > 0 && value.length > first.maxLength) {
    return 'longueur';
  }
  return null;
}

function labelOf(field: Element): string {
  const label = field.querySelector('.field__label > span');
  return label?.textContent?.trim() ?? '';
}

function initForm(form: HTMLFormElement): void {
  if (form.dataset.ready) return;
  form.dataset.ready = '1';
  // Le script prend le relais de la validation du navigateur.
  form.noValidate = true;

  const msgs = JSON.parse(form.dataset.messages ?? '{}') as Messages;
  const status = form.querySelector<HTMLElement>('[data-form-status]');
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const buttonLabel = button?.querySelector<HTMLElement>('.btn__label');
  const idleLabel = buttonLabel?.textContent ?? '';
  const duree = form.querySelector<HTMLInputElement>('input[name="duree"]');
  const loadedAt = performance.now();
  const type = form.dataset.form ?? '';
  // « Prénom : … » en français (espace fine insécable), « First name: … » en anglais.
  const separator = document.documentElement.lang === 'en' ? ': ' : '\u202f: ';

  const fields = () => [...form.querySelectorAll<HTMLElement>('[data-field]')];

  function setError(field: Element, code: Code | null): void {
    const out = field.querySelector<HTMLElement>('[data-error]');
    field.classList.toggle('field--error', Boolean(code));
    for (const c of controlsOf(field)) {
      if (code) c.setAttribute('aria-invalid', 'true');
      else c.removeAttribute('aria-invalid');
    }
    if (out) out.textContent = code ? msgs[code] : '';
  }

  function showStatus(content: string | Node, ok = false): void {
    if (!status) return;
    status.replaceChildren(content);
    status.classList.toggle('form__status--ok', ok);
    status.hidden = false;
  }

  function hideStatus(): void {
    if (!status) return;
    status.hidden = true;
    status.replaceChildren();
  }

  function setBusy(busy: boolean): void {
    if (busy) form.setAttribute('aria-busy', 'true');
    else form.removeAttribute('aria-busy');
    if (button) button.setAttribute('aria-disabled', String(busy));
    if (buttonLabel) buttonLabel.textContent = busy ? msgs.envoiEnCours : idleLabel;
  }

  /** Affiche les erreurs ; met le focus sur le premier champ à corriger. */
  function report(errors: Array<[HTMLElement, Code]>): void {
    for (const field of fields()) setError(field, null);
    for (const [field, code] of errors) setError(field, code);
    const first = errors[0];
    if (!first) return;

    if (errors.length > 1) {
      const wrap = document.createDocumentFragment();
      const intro = document.createElement('p');
      intro.textContent = msgs.resume;
      const list = document.createElement('ul');
      for (const [field, code] of errors) {
        const control = controlsOf(field)[0];
        const item = document.createElement('li');
        const link = document.createElement('a');
        const label = labelOf(field);
        link.href = `#${control?.id ?? ''}`;
        link.textContent = label ? `${label}${separator}${msgs[code]}` : msgs[code];
        link.addEventListener('click', (event) => {
          event.preventDefault();
          control?.focus();
        });
        item.append(link);
        list.append(item);
      }
      wrap.append(intro, list);
      showStatus(wrap);
    } else {
      hideStatus();
    }
    // Le résumé (ou le champ, s'il est seul) vient à l'écran, puis le focus va au premier champ.
    const target = errors.length > 1 && status ? status : first[0];
    target.scrollIntoView({ block: errors.length > 1 ? 'start' : 'center' });
    controlsOf(first[0])[0]?.focus({ preventScroll: true });
  }

  function validate(): Array<[HTMLElement, Code]> {
    const errors: Array<[HTMLElement, Code]> = [];
    for (const field of fields()) {
      const code = check(field);
      if (code) errors.push([field, code]);
    }
    return errors;
  }

  // Une fois une erreur affichée, elle disparaît dès que le champ est corrigé.
  const recheck = (event: Event) => {
    const field = (event.target as Element).closest<HTMLElement>('[data-field]');
    if (!field) return;
    if (field.classList.contains('field--error') || (event.type === 'focusout' && form.dataset.tried)) {
      setError(field, check(field));
    }
  };
  form.addEventListener('input', recheck);
  form.addEventListener('change', recheck);
  form.addEventListener('focusout', recheck);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (form.getAttribute('aria-busy') === 'true') return;
    form.dataset.tried = '1';

    const errors = validate();
    if (errors.length) {
      report(errors);
      return;
    }

    hideStatus();
    if (duree) duree.value = String(Math.round(performance.now() - loadedAt));
    setBusy(true);

    let data: Reponse | null = null;
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
        credentials: 'same-origin',
      });
      data = (await response.json().catch(() => null)) as Reponse | null;
    } catch {
      data = null;
    }

    if (data?.ok) {
      document.dispatchEvent(new CustomEvent('dimo:envoi', { detail: { formulaire: type } }));
      if (type !== 'newsletter' && data.redirect) {
        window.location.assign(data.redirect);
        return;
      }
      // Lettre d'information : message sur place, sans quitter la page.
      form.reset();
      setBusy(false);
      for (const child of [...form.children]) {
        if (child !== status && !(child instanceof HTMLInputElement)) (child as HTMLElement).hidden = true;
      }
      showStatus(msgs.succes, true);
      status?.setAttribute('tabindex', '-1');
      status?.focus();
      return;
    }

    setBusy(false);
    if (data?.errors && Object.keys(data.errors).length) {
      const serverErrors: Array<[HTMLElement, Code]> = [];
      for (const [name, code] of Object.entries(data.errors)) {
        const field = form.querySelector(`[name="${CSS.escape(name)}"]`)?.closest<HTMLElement>('[data-field]');
        if (field && code in msgs) serverErrors.push([field, code]);
      }
      if (serverErrors.length) {
        report(serverErrors);
        return;
      }
    }
    const code = data?.error && data.error in msgs ? data.error : 'envoi';
    showStatus(msgs[code]);
    status?.setAttribute('tabindex', '-1');
    status?.focus();
  });
}

export function initForms(): void {
  document.querySelectorAll<HTMLFormElement>('form[data-form]').forEach(initForm);
}
