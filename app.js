const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#navigation');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
const form=document.querySelector('#contact-form');
if(form){const programme=new URLSearchParams(location.search).get('programme');if(programme&&['Nursery','Primary','Secondary'].includes(programme))form.elements.programme.value=programme;
form.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(form);const subject='Childville enquiry — '+f.get('programme');const body='Name: '+f.get('name')+'\nEmail: '+f.get('email')+'\nProgramme: '+f.get('programme')+'\n\n'+f.get('message');location.href='mailto:info@thechildville.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)})}

const load=document.querySelector('#load-instagram');
if(load)load.addEventListener('click',()=>{
 const quote=document.createElement('blockquote');quote.className='instagram-media';
 quote.dataset.instgrmPermalink=load.dataset.url;quote.dataset.instgrmVersion='14';
 const link=document.createElement('a');link.href=load.dataset.url;link.textContent='View this post on Instagram';quote.append(link);
 document.querySelector('#instagram-embed').append(quote);load.hidden=true;
 const script=document.createElement('script');script.async=true;script.src='https://www.instagram.com/embed.js';document.body.append(script);
});
