(() => {
  const form = document.querySelector('#project-inquiry-form');
  if (!form) return;

  const emailAppButton = document.querySelector('#inquiry-email-app');
  const status = document.querySelector('#inquiry-form-status');
  const recipient = 'ezekieldami23@gmail.com';

  function getInquiry() {
    const data = new FormData(form);
    const value = (name) => String(data.get(name) || '').trim();

    const countryCode = value('country-code');
    const phoneNumber = value('phone');
    const trunkZeroCodes = ['+234', '+44', '+233', '+254', '+27', '+61', '+64', '+353'];
    const nationalNumber = trunkZeroCodes.includes(countryCode)
      ? phoneNumber.replace(/^0+/, '')
      : phoneNumber;
    const phone = phoneNumber
      ? (phoneNumber.startsWith('+') ? phoneNumber : `${countryCode} ${nationalNumber}`.trim())
      : '';

    const inquiry = {
      name: value('name'),
      business: value('business'),
      email: value('email'),
      phone,
      service: value('service'),
      message: value('message'),
    };

    const subject = `Project inquiry: ${inquiry.service || 'New project'} from ${inquiry.name}`;
    const body = [
      'Hi Ezekiel,',
      '',
      'I found your website and would like to discuss a project.',
      '',
      `Name: ${inquiry.name}`,
      `Business: ${inquiry.business || 'Not provided'}`,
      `Email: ${inquiry.email}`,
      `Phone or WhatsApp: ${inquiry.phone || 'Not provided'}`,
      `Service needed: ${inquiry.service}`,
      '',
      'What I would like to discuss:',
      inquiry.message,
      '',
      'Thank you.',
    ].join('\n');

    return { subject, body };
  }

  function isValid() {
    if (form.reportValidity()) return true;
    if (status) status.textContent = 'Please complete the required fields first.';
    return false;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!isValid()) return;

    const { subject, body } = getInquiry();
    const gmailUrl = new URL('https://mail.google.com/mail/');
    gmailUrl.searchParams.set('view', 'cm');
    gmailUrl.searchParams.set('fs', '1');
    gmailUrl.searchParams.set('to', recipient);
    gmailUrl.searchParams.set('su', subject);
    gmailUrl.searchParams.set('body', body);

    if (status) {
      status.textContent = 'Opening Gmail with your details. Please press Send in Gmail to complete your inquiry.';
    }
    window.open(gmailUrl.toString(), '_blank', 'noopener,noreferrer');
  });

  if (emailAppButton) {
    emailAppButton.addEventListener('click', () => {
      if (!isValid()) return;

      const { subject, body } = getInquiry();
      const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      if (status) {
        status.textContent = 'Opening your email app with your details. Please press Send there to complete your inquiry.';
      }
      window.location.href = mailtoUrl;
    });
  }
})();
