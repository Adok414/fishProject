import React from 'react';
import SailingIcon from '@mui/icons-material/Sailing';

const tips = [
  {
    title: 'Құралдарды дұрыс таңдаңыз',
    text: 'Суға және балық түріне лайық таспа, құмырсқа, сымдарды қолданыңыз. Құралдарды әрдайым күтіп, тазалаңыз.'
  },
  {
    title: 'Су қоймасын зерттеңіз',
    text: 'Су ағысын, тереңдігін, температураны бақылап, балық көп шоғырланған жерді табыңыз.'
  },
  {
    title: 'Дұрыс уақытты таңдаңыз',
    text: 'Таңертең және кешке балық белсенді болады, жаңбыр алдындағы немесе кейінгі кезең тиімді.'
  },
  {
    title: 'Тыныштық сақтаңыз',
    text: 'Балық су астындағы дыбыстарға сезімтал, сондықтан қозғалысыңызды жұмсақ жасаңыз.'
  },
  {
    title: 'Қауіпсіздік ережесін ұмытпаңыз',
    text: 'Өмір қалқандары мен ауа-райына сай киім киіп, қауіпсіздік ережелерін сақтаңыз.'
  },
  {
    title: 'Экологияны қорғаңыз',
    text: 'Ластауды болдырмаңыз, өзіңізбен бірге қалған заттарды жинап жүріңіз.'
  },
  {
    title: 'Сабырлы болыңыз',
    text: 'Күту — балықтың жемтігін жеу мүмкіндігін арттырады.'
  }
];

function AkilKenes() {
  return (
    <section className="max-w-5xl mx-auto p-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {tips.map(({ title, text }, idx) => (
        <div
          key={idx}
          className="flex flex-col p-6 rounded-2xl border border-white/10 bg-white/20 backdrop-blur-sm "
        >
          <h3 className="text-lg font-semibold mb-2 text-red-900 text-center">{title}</h3>
          <p className="text-[14px] flex-grow text-center">{text}</p>
          <div className="mt-4 text-right text-green-900 hover:scale-110 transition-transform duration-700">
            <SailingIcon />
          </div>
        </div>
      ))}
    </section>
  );
}

export default AkilKenes;
