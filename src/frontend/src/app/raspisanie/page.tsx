import { buildMetadata } from '@/lib/metadata';
import { getGroups } from '@/lib/api';
import WeeklySchedule from '@/components/WeeklySchedule';

export const dynamic = 'force-dynamic';

export const metadata = buildMetadata({
  title: 'Расписание футбольной секции в Севастополе',
  description:
    'Актуальное расписание тренировок футбольного клуба «Арсенал» Севастополь на неделю. Группы для детей 6–16 лет.',
  path: '/raspisanie',
});

export default async function RaspisaniePage() {
  const groups = await getGroups();

  return (
    <>
      <section className="bg-brand-blue text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-black mb-3">Расписание тренировок</h1>
          <p className="text-blue-300 text-lg">
            Еженедельное расписание тренировок
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <WeeklySchedule groups={groups} />

          {/* Legend */}
          <div className="mt-8 p-4 bg-gray-50 rounded-lg text-sm text-gray-600 space-y-1">
            <p className="font-medium">Места проведения тренировок:</p>
            <p>Футбольное поле, ул. Косарева, 12</p>
            <p>Футбольное поле «Фиджитал центра», ул. Колобова, 21</p>
            <p>
              Спортивный зал Центра физического и когнитивного развития ФК Арсенал, ТЦ Манго, ул. Косарева, 1
            </p>
            <p className="text-gray-500 pt-2">
              Группа 1, 10–12 лет (тренер Троценко Дмитрий Игоревич): вт/чт 17:00–18:30, сб 12:00–13:30 — ул. Косарева, 12.
            </p>
            <p className="text-gray-500">
              Группа 2, 8–10 лет (тренер Крафт Рихард Андреевич): вт 17:00–18:30 — ул. Косарева, 12; чт 19:00–20:00, сб 18:00–19:30 — ул. Колобова, 21.
            </p>
            <p className="text-gray-500">
              Группа 3, 6–12 лет (тренер Троценко Дмитрий Игоревич): ср/пт 16:00–17:30 — спортзал ЦФКР, ТЦ Манго, ул. Косарева, 1.
            </p>
            <p className="text-gray-500">
              Группа 4, ФК Арсенал Мол. (тренер Кулиев Игорь Рамизович): пн/ср/пт 17:30–19:00 — ул. Косарева, 12.
            </p>
            <p className="text-gray-500">
              Сб/Вс — игры на Первенство г. Севастополя, ДЮФЛ Крыма и Симферополя.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
