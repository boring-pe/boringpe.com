update site_content
set value = 'Boring PE · a private enterprise', updated_at = now()
where site = 'boringpe' and key = 'badge';
