'use client';

import { useRef, useState } from 'react';
import { certifications } from './content';

export default function Certifications() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<(typeof certifications)[number]>();
  const backdropPress = useRef(false);

  return <section id="certifications" aria-labelledby="cert-title">
    <small>~/certifications</small>
    <h2 id="cert-title">Certifications</h2>
    <ul className="credentials">
      {certifications.map(cert => (
        <li key={cert.name}>
          <small>{cert.issuer} · {cert.year}</small>
          <h3>{cert.image ? <button className="cert-trigger" aria-haspopup="dialog" onClick={() => {
            setSelected(cert);
            dialog.current?.showModal();
          }}>{cert.name} <span aria-hidden="true">⤢</span></button> : cert.name}</h3>
        </li>
      ))}
    </ul>
    <dialog ref={dialog} className="cert-preview" aria-labelledby="preview-title"
      onPointerDown={event => { backdropPress.current = event.target === event.currentTarget; }}
      onClick={event => {
        if (backdropPress.current && event.target === event.currentTarget) dialog.current?.close();
      }}>
      <div className="cert-sheet">
        <div className="cert-heading">
          <div><small>{selected?.issuer} · {selected?.year}</small><h3 id="preview-title">{selected?.name}</h3></div>
          <form method="dialog"><button autoFocus aria-label="Close certificate preview">Close ×</button></form>
        </div>
        {selected?.image && <img src={selected.image} alt={selected.name + ' certificate from ' + selected.issuer}/>}
      </div>
    </dialog>
  </section>;
}
