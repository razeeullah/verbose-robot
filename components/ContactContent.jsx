'use client';
import {useRef,useState} from 'react';
import {bookingURL,reservationsURL,dispatchEmail,whatsappURL} from '../lib/vehicles.js';

const address='130 Charles Street, Floral Park, NY 11001';
const instagram='https://www.instagram.com/allcomfortlimo_/reels/';
const topics=['Airport transfer','Corporate travel','Wedding / event','Vehicle request','Existing ride','Other'];

const fieldLabels={
  contactName:'Name',
  contactEmail:'Email',
  contactPhone:'Phone',
  contactMessage:'Your message',
  contactAck:'Draft acknowledgment'
};

export default function ContactContent(){
  const [copied,setCopied]=useState(false);
  const [d,setD]=useState({topic:topics[0],name:'',email:'',phone:'',preferred:'Email',message:'',ack:false});
  const [fieldErrors,setFieldErrors]=useState({});
  const [review,setReview]=useState(false);
  const summaryRef=useRef(null);

  const validateSingle=(id,s)=>{
    switch(id){
      case 'contactName':
        return !s.name.trim()?'Enter your name.':'';
      case 'contactEmail': {
        const em=s.email.trim();
        const ok=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em);
        if(s.preferred==='Email'&&!em)return 'Enter your email address for dispatch reply.';
        if(em&&!ok)return 'Enter a valid email address (for example, name@domain.com).';
        return '';
      }
      case 'contactPhone':
        return s.preferred==='Phone'&&!s.phone.trim()?'Enter your phone number for dispatch reply.':'';
      case 'contactMessage':
        return !s.message.trim()?'Enter a message describing your trip or question.':'';
      case 'contactAck':
        return !s.ack?'Confirm that this prepares a draft and does not auto-send.':'';
      default:
        return '';
    }
  };

  const update=(k,v,errorId)=>{
    const next={...d,[k]:v};
    setD(next);
    setReview(false);
    setFieldErrors(prev=>{
      const updated={...prev};
      if(errorId&&updated[errorId]){
        const msg=validateSingle(errorId,next);
        if(msg)updated[errorId]=msg;else delete updated[errorId];
      }
      if(k==='preferred'){
        const eMsg=validateSingle('contactEmail',next);
        const pMsg=validateSingle('contactPhone',next);
        if(eMsg&&updated.contactEmail)updated.contactEmail=eMsg;else delete updated.contactEmail;
        if(pMsg&&updated.contactPhone)updated.contactPhone=pMsg;else delete updated.contactPhone;
      }
      return updated;
    });
  };

  const handleBlur=id=>{
    const msg=validateSingle(id,d);
    if(msg)setFieldErrors(p=>({...p,[id]:msg}));
  };

  const onSubmit=e=>{
    e.preventDefault();
    const errs={};
    for(const id of ['contactName','contactEmail','contactPhone','contactMessage','contactAck']){
      const msg=validateSingle(id,d);
      if(msg)errs[id]=msg;
    }
    if(Object.keys(errs).length){
      setFieldErrors(errs);
      setReview(false);
      setTimeout(()=>summaryRef.current?.focus(),20);
      return;
    }
    setFieldErrors({});
    setReview(true);
  };

  const text='Topic: '+d.topic+'\nName: '+d.name.trim()+'\nEmail: '+(d.email.trim()||'Not provided')+'\nPhone: '+(d.phone.trim()||'Not provided')+'\nPreferred contact: '+d.preferred+'\n\n'+d.message.trim();
  const mail='mailto:'+dispatchEmail+'?subject='+encodeURIComponent('All Comfort enquiry: '+d.topic)+'&body='+encodeURIComponent(text);
  const waMail=whatsappURL+'?text='+encodeURIComponent('All Comfort enquiry ('+d.topic+'):\n\n'+text);
  const errKeys=Object.keys(fieldErrors);

  return (
    <>
      <section className="map-section">
        <div className="map-preview">
          <iframe
            title="Google Map of All Comfort Limousine at 130 Charles Street, Floral Park, NY 11001"
            src={'https://maps.google.com/maps?q='+encodeURIComponent(address)+'&t=&z=15&ie=UTF8&iwloc=&output=embed'}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="map-info">
            <p className="eyebrow">Our location</p>
            <h3>All Comfort Limousine</h3>
            <p>{address}</p>
            <span className="dispatch-badge"><span/> 24/7 live dispatch</span>
            <div className="map-info-actions">
              <a className="button primary" href={'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(address)} target="_blank" rel="noreferrer">Open in Google Maps</a>
              <button
                type="button"
                className="text-link"
                onClick={async()=>{try{await navigator.clipboard.writeText(address);setCopied(true)}catch{setCopied(false)}}}
              >
                {copied?'Address copied ✓':'Copy address'}
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="contact-grid">
        <aside>
          <article className="inner-block">
            <h2>Dispatch hours</h2>
            <p>Open 24 hours a day, 7 days a week for bookings, flight updates, and urgent pickups.</p>
            <span className="dispatch-badge"><span/> Live dispatch</span>
          </article>
          <article className="inner-block">
            <h2>Contact us</h2>
            {[
              ['Call dispatch','tel:+16468399790','(646) 839-9790'],
              ['Email','mailto:'+dispatchEmail,dispatchEmail],
              ['Existing reservations',reservationsURL,'Manage your booking online'],
              ['Instagram reels',instagram,'Follow @allcomfortlimo_']
            ].map(([title,href,detail])=>(
              <a key={title} className="contact-link" href={href}>
                <b>{title}</b>
                <small>{detail}</small>
              </a>
            ))}
          </article>
        </aside>

        <section className="contact-form-card">
          <p className="eyebrow">Get in touch</p>
          <h2>Write to dispatch.</h2>
          <p>Choose a topic and prepare a message draft for our dispatch team. For urgent rides, call (646) 839-9790.</p>

          <form onSubmit={onSubmit} noValidate>
            {errKeys.length>0&&(
              <div className="form-error-summary" role="alert" tabIndex={-1} ref={summaryRef}>
                <strong>Please review the highlighted fields:</strong>
                <ul>{errKeys.map(k=><li key={k}><a href={'#'+k}>{fieldLabels[k]||k}: {fieldErrors[k]}</a></li>)}</ul>
              </div>
            )}

            <div className="pill-set contact-topics" role="group" aria-label="Message topic">
              {topics.map(x=>(
                <button type="button" aria-pressed={d.topic===x} className={d.topic===x?'selected':''} key={x} onClick={()=>update('topic',x)}>
                  {x}
                </button>
              ))}
            </div>

            <div className="planner-fields">
              <div className="planner-field">
                <label htmlFor="contactName">Name *</label>
                <input
                  id="contactName"
                  name="name"
                  required
                  value={d.name}
                  autoComplete="name"
                  aria-invalid={!!fieldErrors.contactName}
                  aria-describedby={fieldErrors.contactName?'contactName-err':undefined}
                  onChange={e=>update('name',e.target.value,'contactName')}
                  onBlur={()=>handleBlur('contactName')}
                />
                {fieldErrors.contactName&&<p className="field-error" id="contactName-err">{fieldErrors.contactName}</p>}
              </div>

              <div className="planner-field">
                <label htmlFor="contactPhone">Phone{d.preferred==='Phone'?' *':' (optional)'}</label>
                <input
                  id="contactPhone"
                  name="phone"
                  type="tel"
                  required={d.preferred==='Phone'}
                  autoComplete="tel"
                  value={d.phone}
                  aria-invalid={!!fieldErrors.contactPhone}
                  aria-describedby={fieldErrors.contactPhone?'contactPhone-err':undefined}
                  onChange={e=>update('phone',e.target.value,'contactPhone')}
                  onBlur={()=>handleBlur('contactPhone')}
                />
                {fieldErrors.contactPhone&&<p className="field-error" id="contactPhone-err">{fieldErrors.contactPhone}</p>}
              </div>

              <div className="planner-field">
                <label htmlFor="contactEmail">Email{d.preferred==='Email'?' *':' (optional)'}</label>
                <input
                  id="contactEmail"
                  name="email"
                  type="email"
                  required={d.preferred==='Email'}
                  autoComplete="email"
                  value={d.email}
                  aria-invalid={!!fieldErrors.contactEmail}
                  aria-describedby={fieldErrors.contactEmail?'contactEmail-err':undefined}
                  onChange={e=>update('email',e.target.value,'contactEmail')}
                  onBlur={()=>handleBlur('contactEmail')}
                />
                {fieldErrors.contactEmail&&<p className="field-error" id="contactEmail-err">{fieldErrors.contactEmail}</p>}
              </div>

              <div className="planner-field">
                <label htmlFor="contactPreferred">Preferred contact</label>
                <select id="contactPreferred" name="preferred" value={d.preferred} onChange={e=>update('preferred',e.target.value)}>
                  <option>Email</option>
                  <option>Phone</option>
                </select>
              </div>

              <div className="planner-field full-field">
                <label htmlFor="contactMessage">Your message *</label>
                <textarea
                  id="contactMessage"
                  name="message"
                  required
                  rows="5"
                  value={d.message}
                  aria-invalid={!!fieldErrors.contactMessage}
                  aria-describedby={fieldErrors.contactMessage?'contactMessage-err':undefined}
                  onChange={e=>update('message',e.target.value,'contactMessage')}
                  onBlur={()=>handleBlur('contactMessage')}
                />
                {fieldErrors.contactMessage&&<p className="field-error" id="contactMessage-err">{fieldErrors.contactMessage}</p>}
              </div>
            </div>

            <label htmlFor="contactAck" className="consent-note">
              <input
                id="contactAck"
                name="ack"
                required
                type="checkbox"
                checked={d.ack}
                aria-invalid={!!fieldErrors.contactAck}
                aria-describedby={fieldErrors.contactAck?'contactAck-err':undefined}
                onChange={e=>update('ack',e.target.checked,'contactAck')}
              />
              I understand this opens an email draft to dispatch and does not send until I press send.
            </label>
            {fieldErrors.contactAck&&<p className="field-error" id="contactAck-err">{fieldErrors.contactAck}</p>}

            <button type="submit" className="button primary">Preview message</button>
          </form>

          {review&&(
            <div className="contact-review" role="status">
              <h3>Review your message</h3>
              <pre>{text}</pre>
              <div className="contact-review-actions">
                <a className="button primary" href={mail}>Open email draft</a>
                <a className="button outline" href={waMail} target="_blank" rel="noopener noreferrer">Send via WhatsApp</a>
              </div>
            </div>
          )}
        </section>
      </div>

      <div className="inline-cta">
        <div>
          <h3>Ready to reserve?</h3>
          <p>Book online for live availability and route-specific rates.</p>
        </div>
        <a className="button primary" href={bookingURL}>Book a ride</a>
      </div>
    </>
  );
}
