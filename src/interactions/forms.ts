// Contact forms have no backend yet. Stop the browser's native GET submit and say so.
export function initForms(): () => void {
  const forms = Array.from(document.querySelectorAll<HTMLFormElement>('form'));

  const onSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    let status = form.nextElementSibling as HTMLElement | null;
    if (!status?.classList.contains('form-status')) {
      status = document.createElement('p');
      status.className = 'form-status';
      status.setAttribute('role', 'status');
      form.insertAdjacentElement('afterend', status);
    }
    status.textContent = 'Sending messages is not connected yet.';
  };

  forms.forEach(form => form.addEventListener('submit', onSubmit));
  return () => forms.forEach(form => form.removeEventListener('submit', onSubmit));
}
