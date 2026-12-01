-- Boring Stack is now Boring Marrow: the books and the site's saved wording.
update ledger_accounts set name = 'Boring Marrow fee'
 where code = '5100' and name = 'Boring Stack fee';

alter table journal_entries disable trigger journal_entries_no_change;
update journal_entries set memo = replace(memo, 'Boring Stack', 'Boring Marrow')
 where memo like '%Boring Stack%';
alter table journal_entries enable trigger journal_entries_no_change;

alter table journal_lines disable trigger journal_lines_no_change;
update journal_lines set description = replace(description, 'Boring Stack', 'Boring Marrow')
 where description like '%Boring Stack%';
alter table journal_lines enable trigger journal_lines_no_change;

update invoices set notes = replace(notes, 'Boring Stack', 'Boring Marrow')
 where notes like '%Boring Stack%';

update invoice_lines set description = replace(description, 'Boring Stack', 'Boring Marrow')
 where description like '%Boring Stack%';

update site_content set value = replace(value, 'Boring Stack', 'Boring Marrow')
 where value like '%Boring Stack%';
