# Build the reader's index from the posts actually selected by Jekyll.
require 'json'
require 'cgi'
Jekyll::Hooks.register :site, :pre_render do |site|
  groups = Hash.new { |h,k| h[k] = [] }
  site.posts.docs.sort.each do |post|
    group = Array(post.data['categories']).last.to_s
    next if group.empty?
    groups[group] << { 'title' => post.data['title'], 'url' => post.url }
    post.data['ink_position'] = groups[group].size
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
    cards << { 'url'=>url, 'title'=>d['title'].to_s, 'date'=>post.date.strftime('%Y-%m-%d'),
               'categories'=>Array(d['categories']).map(&:to_s), 'tags'=>Array(d['tags']).map(&:to_s),
               'cover'=>cover.to_s, 'body'=>(intro.empty? ? text : intro)[0,190] }
    search << [url,text.downcase]
  end
  dir = site.in_dest_dir('assets','ink')
  FileUtils.mkdir_p(dir)
  File.write(File.join(dir,'catalog.json'), JSON.generate(cards))
  File.write(File.join(dir,'search.json'), JSON.generate(search))
end
