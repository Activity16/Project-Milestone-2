const menuButton=document.querySelector("#menu-toggle");
const menu=document.querySelector("#main-menu");
if(menuButton&&menu){
 menuButton.addEventListener("click",()=>{
  const expanded=menuButton.getAttribute("aria-expanded")==="true";
  menuButton.setAttribute("aria-expanded",String(!expanded));menu.hidden=expanded;
 });
 menu.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  menu.hidden=true;menuButton.setAttribute("aria-expanded","false");
 }));
}
const form=document.querySelector("#contact-form");
if(form){
 const fields=[
  {input:document.querySelector("#name"),error:document.querySelector("#name-error"),label:"Name"},
  {input:document.querySelector("#email"),error:document.querySelector("#email-error"),label:"Email address"},
  {input:document.querySelector("#message"),error:document.querySelector("#message-error"),label:"Message"}
 ];
 const status=document.querySelector("#form-status");
 function validate(field){
  let message="";
  if(!field.input.value.trim())message=field.label+" is required.";
  else if(field.input.type==="email"&&!field.input.validity.valid)message="Enter a valid email address.";
  field.error.textContent=message;
  field.input.setAttribute("aria-invalid",String(Boolean(message)));
  return !message;
 }
 fields.forEach(field=>field.input.addEventListener("input",()=>validate(field)));
 form.addEventListener("submit",event=>{
  event.preventDefault();if(status)status.textContent="";
  const valid=fields.map(validate);const firstInvalid=valid.indexOf(false);
  if(firstInvalid!==-1){fields[firstInvalid].input.focus();if(status)status.textContent="Please correct the highlighted fields.";return;}
  if(status)status.textContent="Thank you. The form passed validation; this demo does not send your message.";
  form.reset();fields.forEach(field=>{field.error.textContent="";field.input.setAttribute("aria-invalid","false");});
 });
}
const factButton=document.querySelector("#fact-button");
const factText=document.querySelector("#fact-text");
if(factButton&&factText){
 factButton.addEventListener("click",async()=>{
  factText.textContent="Loading a random fact...";
  try{
   const response=await fetch("https://uselessfacts.jsph.pl/api/v2/facts/random");
   if(!response.ok)throw new Error("Fact request failed");
   const data=await response.json();factText.textContent=data.text;
  }catch(error){factText.textContent="Sorry, a fact could not be loaded. Please try again.";}
 });
}
