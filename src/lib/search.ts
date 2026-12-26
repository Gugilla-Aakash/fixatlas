// Match everyday vocabulary against the same published records on both pages.
export function words(text:string){
 return text.toLowerCase().replace(/wi[\s-]?fi/g,'wifi').replace(/[’']/g,'').split(/[^a-z0-9]+/).filter(Boolean)
}
const aliases:Record<string,string>={insta:'instagram',ig:'instagram',wa:'whatsapp',gray:'grey',wireless:'wifi',dms:'message',dm:'message',messages:'message',msg:'message',msgs:'message',computer:'pc',laptop:'pc',laptops:'pc',wont:'not',cant:'not',recover:'recov',deleted:'delet',deleting:'delet',internet:'internet',editors:'editor'}
const normalize=(s:string)=>words(s).map(t=>aliases[t]??t)
export function rank(query:string,title:string,details:string){
 const keys=normalize(query).filter(t=>!['how','do','i','why','does','can','my','to','is','the','a','in','on','fix','but','are','for','it'].includes(t))
 const heading=normalize(title), other=normalize(details)
 let score=0
 for(const key of keys){
  if(heading.includes(key)) score+=6
  else if(heading.some(t=>t.startsWith(key)))score+=4
  else if(other.some(t=>t.startsWith(key)))score++
  else return -1
 }
 return score
}
