import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Waves, X } from 'lucide-react';

function Footers() {
  const [activeModal, setActiveModal] = useState(null); // 'terms' | 'privacy' | null

  // Lock body scroll when modal is active
  useEffect(() => {
    if (activeModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeModal]);

  return (
    <footer className='footer-premium'>
      <div className='footer-inner'>

        <div className='footer-grid'>
          {/* Left Column - Brand & Links */}
          <div className='footer-brand-col'>
            <div className="footer-logo-wrap">
              <div className='footer-logo-brand'>
                <Waves className='footer-logo-icon' size={32} strokeWidth={1.5} />
                <span className="footer-logo-text">
                  <span className='logo-bold'>ЖАҒАЖАЙ</span>
                  <span className='logo-thin'>ДЕМАЛЫСЫ</span>
                </span>
              </div>
            </div>
            <div className='footer-links'>
              <button onClick={() => setActiveModal('terms')} className='footer-link-btn'>Қызмет көрсету шарттары</button>
              <button onClick={() => setActiveModal('privacy')} className='footer-link-btn'>Құпиялылық саясаты</button>
              <Link href={`mailto:rakeshpallamgod@gmail.com?subject=${encodeURIComponent('Сұрақ')}&body=${encodeURIComponent('Сәлеметсіз бе! Қосымша ақпарат алғым келеді.')}`} target='_blank' className='footer-link'>Бізбен байланысу</Link>
            </div>
          </div>

          {/* Middle Column */}
          <div className='footer-middle-col' />

          {/* Right Column - Map */}
          <div className='footer-map-col'>
            <div className='footer-map-label'>
              <h3 className='footer-map-title'>Біздің мекенжайымыз</h3>
            </div>

            <div className='footer-map-wrap group'>
              <img
                src='https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2000&auto=format&fit=crop'
                alt="Әлем картасы"
                className='footer-map-img'
              />

              {/* Pin */}
              <div className='footer-map-pin'>
                <div className='footer-map-pin-icon'>
                  <svg
                    width='24'
                    height='24'
                    viewBox='0 0 24 24'
                    fill='#d4af37'
                    stroke='#000'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  >
                    <path d='M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z' />
                    <circle cx='12' cy='10' r='3' fill='black' />
                  </svg>
                </div>
                <div className='footer-map-pin-label'>Beach Resort</div>
              </div>

              {/* Hover Anchor */}
              <div className='footer-map-hover'>
                <a
                  href='https://maps.google.com'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='footer-map-btn'
                >
                  Картаны ашу
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className='footer-bottom'>
          <p className='footer-copy'>
            &copy;
            {new Date().getFullYear()}
            BEACH RESORT. БАРЛЫҚ ҚҰҚЫҚТАР ҚОРҒАЛҒАН.
          </p>
          <div className='footer-social'>
            <Link href='https://www.instagram.com' target='_blank' className='footer-social-link'>Instagram</Link>
            <Link href='https://github.com/darvex-0' target='_blank' className='footer-social-link'>GITHUB</Link>
            <Link href='https://x.com/Moneyman4444444' target='_blank' className='footer-social-link'>X</Link>
          </div>
        </div>
      </div>

      {/* Modal Popup overlay */}
      {activeModal && (
        <div className='modal-overlay' onClick={() => setActiveModal(null)}>
          <div className='modal-container' onClick={(e) => e.stopPropagation()}>
            <div className='modal-header'>
              <div className='modal-title-wrap'>
                <Waves className='modal-title-icon' size={28} strokeWidth={1.5} />
                <h2 className='modal-title'>
                  {activeModal === 'terms' ? 'Қызмет көрсету шарттары' : 'Құпиялылық саясаты'}
                </h2>
              </div>
              <button className='modal-close-btn' onClick={() => setActiveModal(null)} aria-label="Терезені жабу">
                <X size={20} />
              </button>
            </div>

            <div className='modal-body'>
              {activeModal === 'terms' ? (
                <>
                  <h3>1. Шарттарды қабылдау</h3>
                  <p>
                    Beach Resort-қа қош келдіңіз. Сайтымызды пайдалану, нөмір брондау немесе қонақтарға арналған қызметтерді алу арқылы осы қызмет көрсету шарттарын қабылдайсыз және оларды сақтауға келісесіз. Шарттармен келіспесеңіз, қызметтерімізді пайдаланбаңыз.
                  </p>

                  <h3>2. Брондау ережелері</h3>
                  <p>
                    Брондау бос нөмірлердің болуына және жазбаша растауға байланысты. Брондауға кепілдік беру үшін жарамды банк картасы мен расталған электрондық пошта қажет. Бағалар өзгеруі мүмкін және жергілікті валютамен көрсетіледі. Арнайы көрсетілмесе, жергілікті салықтар мен туристік алымдар бағаға кірмейді.
                  </p>

                  <h3>3. Брондаудан бас тарту және келмей қалу</h3>
                  <p>
                    Бір тәуліктік тұру ақысы мен салық көлеміндегі айыппұлды болдырмау үшін брондаудан жоспарланған 15:00-дегі келу уақытынан кемінде 48 сағат бұрын бас тарту қажет. Арнайы акциялар, алдын ала төленген пакеттер және мереке күндеріндегі брондаулар өзгертілмейді әрі олардың ақысы қайтарылмайды.
                  </p>

                  <h3>4. Орналасу және қонақтарға қойылатын талаптар</h3>
                  <p>
                    Қонақтар 18 жасқа толған болуы және орналасу кезінде фотосуреті бар жарамды жеке куәлік ұсынуы керек. Қосымша шығындарды өтеу үшін банк картасында кепілдік сомасы бұғатталады. Орналасу 15:00-ден басталады, шығу уақыты — 11:00.
                  </p>

                  <h3>5. Демалыс орнының ішкі тәртібі</h3>
                  <p>
                    Барлық жабық бөлмелер мен балкондарда темекі шегуге тыйым салынады. Бұл ереже бұзылса, қалпына келтіру ақысы алынады. Қонақтар әдеп сақтауы тиіс. Мүлікті бүлдіру, заңсыз әрекеттер немесе басқа қонақтардың тыныштығын өрескел бұзу ақыны қайтармай, дереу шығарып жіберуге негіз болады.
                  </p>

                  <h3>6. Жауапкершілікті шектеу</h3>
                  <p>
                    Қолданыстағы тұтынушылар құқығын қорғау заңнамасында көзделген жағдайларды қоспағанда, Beach Resort брондау жүйесін, тұру орындарын немесе қызметтерін пайдалану не пайдалана алмау салдарынан туындаған тікелей, жанама немесе өзге залалдар үшін жауап бермейді.
                  </p>
                </>
              ) : (
                <>
                  <h3>1. Біз жинайтын мәліметтер</h3>
                  <p>
                    Біз нөмір брондау, аккаунт ашу немесе жаңалықтарға жазылу кезінде өзіңіз берген жеке мәліметтерді жинаймыз. Оларға аты-жөніңіз, электрондық поштаңыз, телефон нөміріңіз, мекенжайыңыз, төлем деректері және демалысқа қатысты қалауларыңыз кіруі мүмкін.
                  </p>

                  <h3>2. Мәліметтерді пайдалану</h3>
                  <p>
                    Мәліметтеріңіз брондауды өңдеу, аккаунт пен электрондық поштаны растау, қызметті қалауыңызға бейімдеу, төлемдерді өңдеу және келу туралы еске салу үшін пайдаланылады. Келісім берген болсаңыз, арнайы ұсыныстар да жіберіледі.
                  </p>

                  <h3>3. Деректерді қорғау және қауіпсіздік</h3>
                  <p>
                    Сіздің қауіпсіздігіңіз біз үшін маңызды. Онлайн төлемдер мен жеке деректерді тасымалдау SSL/TLS технологиясы арқылы шифрланады. Төлем деректері PCI-DSS стандарттарына сай өңделеді. Банк картасының құпия мәліметтері серверлерімізде сақталмайды.
                  </p>

                  <h3>4. Cookie файлдары және бақылау технологиялары</h3>
                  <p>
                    Сайтты пайдалануды жеңілдету, кіру статистикасын талдау, таңдауларыңызды есте сақтау және жеке ұсыныстар көрсету үшін cookie файлдары мен веб-маяктар қолданылады. Cookie рұқсаттарын браузер баптауларында өзгерте аласыз. Оларсыз брондау порталының кейбір мүмкіндіктері толық жұмыс істемеуі мүмкін.
                  </p>

                  <h3>5. Жеке деректерді бөлісу</h3>
                  <p>
                    Beach Resort қонақтардың мәліметтерін үшінші тараптарға сатпайды және жалға бермейді. Деректер тек сұратқан қызметіңізді орындауға қажет сенімді серіктестерге, соның ішінде төлем, поштаны растау және брондау қызметтеріне беріледі.
                  </p>

                  <h3>6. Қонақтардың құқықтары мен таңдауы</h3>
                  <p>
                    Сіз өзіңіз туралы сақталған жеке деректерге қол жеткізуді, қате мәліметтерді түзетуді немесе деректеріңізді жоюды сұрауға құқылысыз. Осы құқықтарды пайдалану үшін қонақтармен жұмыс істеу қызметіне хабарласыңыз.
                  </p>
                </>
              )}
            </div>

            <div className='modal-footer'>
              <button className='modal-footer-btn' onClick={() => setActiveModal(null)}>
                Жабу
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}

export default Footers;
