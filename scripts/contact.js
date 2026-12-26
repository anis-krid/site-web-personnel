const form = document.querySelector('#contact-form');
const statusBox = document.querySelector('#contact-status');

if (form && statusBox) {
  form.addEventListener('submit', event => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const subject = 'Message depuis le portfolio d’Anis Krid';
    const body = `Nom : ${data.get('name')}
E-mail : ${data.get('email')}

Message :
${data.get('message')}`;

    const url = 'https://mail.google.com/mail/?view=cm&fs=1&to=' +
      encodeURIComponent('aniskrid750@gmail.com') +
      '&su=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);

    const draft = window.open(url, '_blank');

    statusBox.replaceChildren();

    if (draft) {
      draft.opener = null;
      statusBox.textContent = 'Gmail s’ouvre avec votre message. Vérifiez-le puis appuyez sur « Envoyer ».';
    } else {
      statusBox.textContent = 'La fenêtre a peut-être été bloquée. Ouvrez Gmail avec ce lien : ';

      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Rédiger le message';

      statusBox.append(link);
    }
  });
}