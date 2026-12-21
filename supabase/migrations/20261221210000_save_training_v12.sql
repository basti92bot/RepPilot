-- A retry reuses the same UUID. All tables retain their existing RLS checks.
create function public.save_training_v12(owner_id uuid, entry jsonb)
returns uuid language plpgsql security invoker set search_path = ''
as $$
declare
  training_id uuid := (entry->>'uploadId')::uuid;
  started timestamptz := (entry->>'startedAt')::timestamptz;
  finished timestamptz := (entry->>'finishedAt')::timestamptz;
  exercise record;
  exercise_id uuid;
  volume numeric;
begin
  if owner_id is null or owner_id is distinct from auth.uid() then
    raise exception 'Wrong training owner';
  end if;
  if training_id is null or started is null or finished is null or finished < started then
    raise exception 'Invalid training';
  end if;
  if entry->>'type' = 'run' then
    insert into public.runs(id,user_id,run_type,started_at,finished_at,distance_km,duration_seconds)
    values(training_id,owner_id,entry->>'runType',started,finished,
      (entry->>'distanceKm')::numeric,(entry->>'durationSeconds')::integer)
    on conflict(id) do nothing;
    if not exists(select 1 from public.runs where id=training_id and user_id=owner_id and started_at=started)
      then raise exception 'Run conflict'; end if;
    return training_id;
  end if;
  select sum((s->>'weight')::numeric * (s->>'reps')::integer) into volume
    from jsonb_array_elements(entry->'exercises') e,
         jsonb_array_elements(e->'sets') s where s->>'done'='true';
  if volume is null then raise exception 'No completed sets'; end if;
  insert into public.workouts(id,user_id,title,started_at,finished_at,total_volume)
    values(training_id,owner_id,entry->>'title',started,finished,volume)
    on conflict(id) do nothing;
  if not found then
    if not exists(select 1 from public.workouts where id=training_id and user_id=owner_id and started_at=started)
      then raise exception 'Workout conflict'; end if;
    return training_id;
  end if;
  for exercise in select * from jsonb_array_elements(entry->'exercises') with ordinality loop
    if not exists(select 1 from jsonb_array_elements(exercise.value->'sets') s where s->>'done'='true')
      then continue; end if;
    insert into public.workout_exercises(workout_id,exercise_name,position)
      values(training_id,exercise.value->>'name',exercise.ordinality) returning id into exercise_id;
    insert into public.workout_sets(workout_exercise_id,set_number,weight,reps)
      select exercise_id,(s->>'index')::integer,(s->>'weight')::numeric,(s->>'reps')::integer
      from jsonb_array_elements(exercise.value->'sets') s where s->>'done'='true';
  end loop;
  return training_id;
end;
$$;
revoke all on function public.save_training_v12(uuid,jsonb) from public,anon;
grant execute on function public.save_training_v12(uuid,jsonb) to authenticated;
