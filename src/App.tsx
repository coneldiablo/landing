import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-2xl tracking-tight text-slate-900">zaza<span className="text-brand-600">щит</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-600">
            <a href="#about" className="hover:text-brand-600 transition-colors">Суть проекта</a>
            <a href="#modules" className="hover:text-brand-600 transition-colors">Модули системы</a>
            <a href="#download" className="hover:text-brand-600 transition-colors">Скачать</a>
          </div>
          <a href="#download" className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg transition-colors shadow-md">
            Получить доступ
          </a>
        </div>
      </nav>

      <main className="relative z-10 pt-32 pb-20">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 pt-12 pb-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 border border-brand-100 text-brand-700 text-sm font-bold mb-8">
              <span>GameFi + CyberSec Экосистема</span>
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight mb-6 text-slate-900 leading-tight">
              Защищаем в фоне.<br />
              <span className="text-brand-600">Обучаем в игре.</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">
              Комплексная система ИИ-фильтрации экстремистского и мошеннического контента, объединенная с интерактивной игрой «Нейро-Детектив» для формирования мышечной памяти кибербезопасности.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#download" className="w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2 text-lg shadow-md">
                Скачать модули
              </a>
              <a href="#about" className="w-full sm:w-auto px-8 py-4 bg-white border border-slate-300 hover:bg-slate-50 text-slate-900 font-bold rounded-xl transition-colors flex items-center justify-center gap-2 text-lg shadow-sm">
                Узнать больше
              </a>
            </div>
          </motion.div>
        </section>

        {/* About Section */}
        <section id="about" className="max-w-7xl mx-auto px-6 py-24">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 text-slate-900">
                Экосистема <span className="text-brand-600">«Игра ↔ Реальная жизнь»</span>
              </h2>
              <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                <p>
                  zazaщит — это не просто тест или антивирус. Это полноценный продукт, который связывает ваши действия в реальном интернете с игровым прогрессом.
                </p>
                <p>
                  Если фоновый ИИ-плагин предупреждает вас об опасности (фишинг, скам, дипфейк), но вы игнорируете алерт, срабатывает <strong className="text-slate-900 font-bold">экосистемный триггер</strong>.
                </p>
                <ul className="space-y-6 mt-8">
                  <li className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-red-50 text-red-600 mt-1 border border-red-100 font-bold text-lg shrink-0">
                      01
                    </div>
                    <div>
                      <strong className="text-slate-900 block text-lg mb-1">Пробой защиты</strong>
                      В игре обнуляется счетчик «Дней продержался» и списывается виртуальный баланс.
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-brand-50 text-brand-600 mt-1 border border-brand-100 font-bold text-lg shrink-0">
                      02
                    </div>
                    <div>
                      <strong className="text-slate-900 block text-lg mb-1">Экстренный уровень</strong>
                      Нейросеть (RuGPT) генерирует штрафной босс-файт именно с тем типом угрозы, на которую вы попались в реальности.
                    </div>
                  </li>
                </ul>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="card p-8 relative z-10 overflow-hidden bg-slate-900 text-slate-300">
                <div className="flex items-center justify-between mb-8 border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-slate-700" />
                    <div className="w-3 h-3 rounded-full bg-slate-700" />
                    <div className="w-3 h-3 rounded-full bg-slate-700" />
                  </div>
                  <div className="font-mono text-xs text-slate-500 font-bold">zazashchit_monitor.exe</div>
                </div>
                <div className="space-y-4 font-mono text-sm">
                  <div className="flex gap-3"><span className="text-brand-500 font-bold shrink-0">[OK]</span> <span>Инициализация модулей...</span></div>
                  <div className="flex gap-3"><span className="text-brand-500 font-bold shrink-0">[OK]</span> <span>Подключение к реестру...</span></div>
                  <div className="flex gap-3"><span className="text-slate-500 font-bold shrink-0">[..]</span> <span className="text-slate-400">Анализ трафика запущен.</span></div>
                  <div className="text-yellow-400 mt-6 pt-4 border-t border-slate-800">{'>'} [WARNING] Обнаружен подозрительный паттерн (Манхэттенское расстояние: 96%)</div>
                  <div className="text-red-400">{'>'} [ALERT] Пользователь проигнорировал предупреждение!</div>
                  <div className="text-brand-400">{'>'} [SYSTEM] Отправка триггера в модуль "Нейро-Детектив"...</div>
                  <div className="text-brand-400">{'>'} [SYSTEM] Запущен штрафной уровень генерации (RuGPT).</div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Modules Section */}
        <section id="modules" className="max-w-7xl mx-auto px-6 py-24 border-t border-slate-200">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-slate-900">Модули Системы</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Архитектура zazaщит состоит из независимых, но тесно интегрированных компонентов, обеспечивающих защиту и обучение.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Module 1 */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="card p-8 flex flex-col h-full"
            >
              <h3 className="text-xl font-bold mb-3 text-slate-900">Фоновый ИИ-фильтр</h3>
              <p className="text-slate-600 flex-grow leading-relaxed">
                Браузерное расширение и глобальное Python-приложение. Блокирует фишинг, скам и экстремистский контент на основе реестра Роскомнадзора и ML-моделей.
              </p>
              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-md bg-slate-100 text-xs font-mono font-bold text-slate-600">FastAPI</span>
                <span className="px-3 py-1 rounded-md bg-slate-100 text-xs font-mono font-bold text-slate-600">WebExtensions</span>
              </div>
            </motion.div>

            {/* Module 2 */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="card p-8 flex flex-col h-full"
            >
              <h3 className="text-xl font-bold mb-3 text-slate-900">Нейро-Анализатор</h3>
              <p className="text-slate-600 flex-grow leading-relaxed">
                Ядро системы. Использует RuBERT для классификации текста, RuGPT для контекстного анализа и CNN+SVM для выявления стеганографии в изображениях.
              </p>
              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-md bg-slate-100 text-xs font-mono font-bold text-slate-600">RuBERT</span>
                <span className="px-3 py-1 rounded-md bg-slate-100 text-xs font-mono font-bold text-slate-600">PyTorch</span>
                <span className="px-3 py-1 rounded-md bg-slate-100 text-xs font-mono font-bold text-slate-600">CNN+SVM</span>
              </div>
            </motion.div>

            {/* Module 3 */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="card p-8 flex flex-col h-full"
            >
              <h3 className="text-xl font-bold mb-3 text-slate-900">Игра «Нейро-Детектив»</h3>
              <p className="text-slate-600 flex-grow leading-relaxed">
                Мобильное приложение с механикой свайпов. Игрок выступает в роли детектива, распознавая мошеннические схемы (от простых СМС до сложных дипфейков).
              </p>
              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-md bg-slate-100 text-xs font-mono font-bold text-slate-600">React Native</span>
                <span className="px-3 py-1 rounded-md bg-slate-100 text-xs font-mono font-bold text-slate-600">Gamification</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Download Section */}
        <section id="download" className="max-w-7xl mx-auto px-6 py-24 border-t border-slate-200">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-6 text-slate-900">Готовы усилить защиту?</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Скачайте компоненты системы zazaщит для тестирования. Прототипы модулей доступны для загрузки в рамках хакатона.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <a href="#" className="group p-8 rounded-2xl bg-white border border-slate-200 hover:border-brand-600 hover:shadow-md transition-all text-left flex flex-col">
              <h4 className="text-xl font-bold mb-3 text-slate-900">Браузерный плагин</h4>
              <p className="text-base text-slate-600 mb-8 flex-grow">Расширение для Chrome/Firefox. Локальный анализ и блокировка.</p>
              <div className="inline-flex items-center gap-2 text-sm font-bold text-brand-600 group-hover:text-brand-700 transition-colors">
                Скачать .zip
              </div>
            </a>

            <a href="#" className="group p-8 rounded-2xl bg-white border border-slate-200 hover:border-brand-600 hover:shadow-md transition-all text-left flex flex-col">
              <h4 className="text-xl font-bold mb-3 text-slate-900">Desktop-клиент</h4>
              <p className="text-base text-slate-600 mb-8 flex-grow">Глобальное Python-приложение для фильтрации всего трафика ОС.</p>
              <div className="inline-flex items-center gap-2 text-sm font-bold text-brand-600 group-hover:text-brand-700 transition-colors">
                Скачать .exe
              </div>
            </a>

            <a href="#" className="group p-8 rounded-2xl bg-white border border-slate-200 hover:border-brand-600 hover:shadow-md transition-all text-left flex flex-col">
              <h4 className="text-xl font-bold mb-3 text-slate-900">Игра Нейро-Детектив</h4>
              <p className="text-base text-slate-600 mb-8 flex-grow">Мобильное приложение для обучения (Android APK).</p>
              <div className="inline-flex items-center gap-2 text-sm font-bold text-brand-600 group-hover:text-brand-700 transition-colors">
                Скачать .apk
              </div>
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-12 px-6 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 text-slate-400">
            <span className="font-display font-bold text-xl tracking-tight">zazaщит</span>
          </div>
          <div className="text-slate-500 text-sm text-center md:text-right font-medium">
            <p>Прототип разработан в рамках хакатона.</p>
            <p className="mt-1">© 2026 Все права защищены.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
