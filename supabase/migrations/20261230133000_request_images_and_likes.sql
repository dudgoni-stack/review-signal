-- Keep image_path as the cover so existing single-image requests still work.
alter table public.review_requests
  add column extra_images text[] not null default '{}',
  add constraint review_requests_extra_images_check check (
    cardinality(extra_images) <= 2
    and (cardinality(extra_images) = 0 or image_path is not null)
    and array_position(extra_images, null) is null
    and (extra_images[1] is null or extra_images[1] ~ ('^' || id::text || '/[a-f0-9-]{36}\.webp$'))
    and (extra_images[2] is null or extra_images[2] ~ ('^' || id::text || '/[a-f0-9-]{36}\.webp$'))
    and (extra_images[1] is null or image_path <> extra_images[1])
    and (extra_images[2] is null or image_path <> extra_images[2])
    and (extra_images[2] is null or extra_images[1] <> extra_images[2])
  );

create table public.review_request_likes (
  request_id uuid not null references public.review_requests(id) on delete cascade,
  visitor_id uuid not null,
  created_at timestamptz not null default now(),
  primary key (request_id, visitor_id)
);

alter table public.review_request_likes enable row level security;
revoke all on public.review_request_likes from public, anon, authenticated;
grant select, insert, delete on public.review_request_likes to service_role;
