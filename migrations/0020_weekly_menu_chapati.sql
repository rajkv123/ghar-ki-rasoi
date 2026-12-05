update weekly_menu
set dish_name = 'Chapati', updated_at = now()
where category = 'bread' and btrim(dish_name) = 'Roti';
