update site_content
set value = 'The social and economic initiative beside Boring PE. It is funded through its own fund. It is not Build, Co-Build, Own, or Boring Marrow.',
    updated_at = now()
where site = 'boringpe' and key = 'impactBody'
  and value like '%Rahul Mane%';
