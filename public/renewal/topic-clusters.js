// Replace build-time snapshots with current published links; preserve snapshots if the API is unavailable.
(()=>{for(const root of document.querySelectorAll('[data-topic-cluster]')){
 let path=root.dataset.topicCluster
 fetch('/api/topic-cluster?center='+encodeURIComponent(path),{credentials:'omit'}).then(r=>r.ok?r.json():Promise.reject()).then(data=>{
  for(const [key,selector,group] of [['posts','[data-topic-post-list]','[data-topic-posts]'],['cases','[data-topic-case-list]','[data-topic-cases]']]){
   const items=data[key], list=root.querySelector(selector);if(!Array.isArray(items)||!list)continue
   const els=items.filter(x=>typeof x.title==='string'&&typeof x.href==='string'&&/^\/(blog|cases)\/[^/]+$/.test(x.href)).map(x=>{const li=document.createElement('li'),a=document.createElement('a');a.href=x.href;a.textContent=x.title+' ↗';li.append(a);return li})
   list.replaceChildren(...els)
   if(key==='cases')root.querySelector(group).hidden=els.length===0
  }
 }).catch(()=>{})
}})();
