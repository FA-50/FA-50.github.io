# Build the reader's index from the posts actually selected by Jekyll.
require 'json'
require 'cgi'
require 'tmpdir'

# Render post bodies in one batch. Jekyll still owns dates, permalinks, layouts and archives.
Jekyll::Hooks.register :site, :pre_render do |site|
  docs = site.posts.docs.select { |p| p.relative_path.match?(/\.(md|markdown)\z/i) }
  next if docs.empty?
  Dir.mktmpdir('fa50-render-') do |dir|
    if ENV['FA50_LOCAL_PREPARED'] == '1'
      output = File.join(site.source, '_fa50', 'local.json')
    else
      output = File.join(dir, 'rendered.json')
      program = File.join(site.source, '_fa50', 'render.cjs')
      ok = system('node', program, output, chdir: site.source)
      raise 'FA-50 Markdown rendering failed. Check Node.js and npm logs.' unless ok
    end
    bodies = JSON.parse(File.read(output, encoding: 'UTF-8'))
    local_urls = docs.to_h { |p| [File.basename(p.relative_path), p.url] }
    docs.each do |doc|
      key = doc.relative_path.tr('\\', '/').sub(%r{\A/}, '')
      html = bodies.fetch(key)
      # Only rewrite links to named local posts. Leave example code and URLs in text alone.
      html = html.gsub(%r{(<a\b[^>]*?\shref=")https?://(?:127\.0\.0\.1|localhost):\d+/\?post=([^"&#]+)(?:&amp;[^"#]*)?(#[^"]*)?"}i) do |whole|
        prefix, name, fragment = Regexp.last_match.captures
        url = local_urls[CGI.unescape(name)]
        url ? prefix + CGI.escapeHTML(url) + fragment.to_s + '"' : whole
      end
      doc.instance_variable_set(:@fa50_html, html)
    end
  end
end

Jekyll::Hooks.register :posts, :pre_render do |doc, _payload|
  # The Markdown has already been processed. Keep Liquid examples and code literal.
  doc.content = '' if doc.instance_variable_defined?(:@fa50_html)
end

Jekyll::Hooks.register :posts, :post_convert do |doc|
  if doc.instance_variable_defined?(:@fa50_html)
    doc.content = doc.remove_instance_variable(:@fa50_html)
  end
end

Jekyll::Hooks.register :site, :pre_render do |site|
  groups = Hash.new { |h,k| h[k] = [] }
  site.posts.docs.sort.each do |post|
    group = Array(post.data['categories']).last.to_s
    next if group.empty?
    groups[group] << { 'title' => post.data['title'], 'url' => post.url }
    post.data['ink_position'] = groups[group].size
  end
  orders = site.data['fa50_series'] || {}
  docs = site.posts.docs.each_with_object({}) { |p, h| h[p.url] = p }
  groups.each do |name, chapters|
    next unless orders[name].is_a?(Array)
    ranks = orders[name].each_with_index.to_h
    chapters.sort_by! do |entry|
      p = docs.fetch(entry['url'])
      [ranks.fetch(File.basename(p.path), ranks.size), p.data['ink_position']]
    end
    chapters.each_with_index do |entry, i|
      p = docs.fetch(entry['url'])
      p.data['ink_position'] = i + 1
      p.data['fa50_rank'] = i + 1
    end
  end
  site.data['ink_groups'] = groups.to_h
end

Jekyll::Hooks.register :site, :post_write do |site|
  cards = []
  search = []
  seen = {}
  site.posts.docs.sort.reverse_each do |post|
    next unless post.write? && File.file?(post.destination(site.dest))
    url = post.url
    raise "Duplicate post URL: #{url}" if seen[url]
    seen[url] = true
    d = post.data
    cover = d['image']
    cover = cover['path'] if cover.is_a?(Hash)
    html = post.output.to_s.split('<!--ink-body-start-->',2)[1].to_s.split('<!--ink-body-end-->',2).first.to_s
    text = CGI.unescapeHTML(html.gsub(/<script\b.*?<\/script>|<style\b.*?<\/style>/mi,' ').gsub(/<[^>]*>/m,' ')).gsub(/\s+/,' ').strip
    intro = CGI.unescapeHTML(html.gsub(/<pre\b.*?<\/pre>|<script\b.*?<\/script>|<style\b.*?<\/style>/mi,' ').gsub(/<[^>]*>/m,'')).gsub(/\s+/,' ').strip
    cards << { 'rank'=>d['fa50_rank'], 'url'=>url, 'title'=>d['title'].to_s, 'date'=>post.date.strftime('%Y-%m-%d'),
               'categories'=>Array(d['categories']).map(&:to_s),
               'cover'=>cover.to_s, 'body'=>(intro.empty? ? text : intro)[0,190] }
    search << [url,text.downcase]
  end
  dir = site.in_dest_dir('assets','ink')
  FileUtils.mkdir_p(dir)
  File.write(File.join(dir,'catalog.json'), JSON.generate(cards))
  File.write(File.join(dir,'search.json'), JSON.generate(search))
end

# Replace the Chirpy worker in the built site, after all theme files were written.
Jekyll::Hooks.register :site, :post_write do |site|
  next unless Jekyll.env == 'production'
  File.write(site.in_dest_dir('sw.min.js'), <<~'FA50_END')
// FA-50 HTML freshness v1. No cache-first navigation.
const isBlog = url => url.origin === self.location.origin &&
  /^\/(?:index\.html|page\d+\/?|(?:posts|tags|categories|archives|about)(?:\/.*)?)?$/.test(url.pathname)
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()))
self.addEventListener('activate', event => event.waitUntil((async () => {
  const old = (await caches.keys().catch(() => [])).filter(key => /^chirpy-\d+$/.test(key))
  const tabs = old.length ? await self.clients.matchAll({type:'window',includeUncontrolled:true}) : []
  await self.clients.claim()
  await Promise.allSettled(old.map(k => caches.delete(k)))
  // Refresh an already-open old blog page once. Ignore unrelated projects and hidden tabs.
  void Promise.allSettled(tabs.filter(c => c.frameType === 'top-level' &&
    c.visibilityState === 'visible' && isBlog(new URL(c.url))).map(c => c.navigate(c.url)))
})()))
self.addEventListener('message', event => {
  if(event.data === 'FA50_CHECK' && event.ports[0])event.ports[0].postMessage('FA50_NETWORK_V1')
})
self.addEventListener('fetch', event => {
  const req=event.request
  if(req.method !== 'GET' || req.mode !== 'navigate')return
  const u=new URL(req.url)
  if(!isBlog(u))return
  // Only the network subrequest carries a nonce. Keep the browser location unchanged.
  u.searchParams.set('__fa50_html',Date.now().toString(36))
  event.respondWith((async()=>{
    try {
      const res=await fetch(u.href,{cache:'no-store',mode:'same-origin',credentials:'same-origin',
        redirect:'manual',headers:{Accept:'text/html,application/xhtml+xml'}})
      if(res.status===200 && /^text\/html\b/i.test(res.headers.get('Content-Type')||''))return res
    }catch{}
    // Preserve redirects and GitHub Pages' normal 404 response.
    return fetch(req,{cache:'no-store'})
  })())
})
FA50_END
  File.write(site.in_dest_dir('fa50-refresh.html'), <<~'FA50_END')
<!doctype html><html lang="ko"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>FA-50 블로그 업데이트</title>
<style>body{margin:12vh auto;padding:24px;max-width:540px;font:17px/1.7 system-ui;color:#142038}b,a{color:#235bd6}h1{font-size:25px}</style></head>
<body><b>FA-50</b><h1>블로그 업데이트</h1><p role="status" id="msg">최신 서비스 워커를 확인하고 있어요.</p><a href="/?tab=series">시리즈로 돌아가기</a>
<script>
(async()=>{
 const msg=document.getElementById('msg')
 try{
  if(location.hostname!=='fa-50.github.io'||!('serviceWorker' in navigator))throw Error()
  const reg=await navigator.serviceWorker.register('/sw.min.js',{scope:'/',updateViaCache:'none'})
  await reg.update()
  for(let n=0;n<20;n++){
   const worker=navigator.serviceWorker.controller
   if(worker && worker.state==='activated'){
    const ok=await new Promise(resolve=>{
      const pair=new MessageChannel()
      const finish=val=>{pair.port1.close();resolve(val)}
      pair.port1.onmessage=e=>finish(e.data==='FA50_NETWORK_V1')
      worker.postMessage('FA50_CHECK',[pair.port2])
      setTimeout(()=>finish(false),500)
    })
    if(ok){location.replace('/?tab=series');return}
   }
   await new Promise(resolve=>setTimeout(resolve,450))
  }
  throw Error()
 }catch{msg.textContent='업데이트를 확인하지 못했어요. 배포가 끝나고 잠시 뒤 다시 열어 주세요. 브라우저에서 서비스 워커를 차단했는지도 확인해 주세요.'}
})()
</script></body></html>
FA50_END
end
