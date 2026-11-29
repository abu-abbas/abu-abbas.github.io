<template>
  <div id="app" v-cloak>
    <div class="desk">
      <div class="toolbar no-print">
        <button
          @click="toggleLang"
          :title="lang === 'id' ? 'English version' : 'Versi Bahasa Indonesia'"
          class="tool-btn tool-lang"
        >
          {{ lang === 'id' ? 'EN' : 'ID' }}
        </button>
        <button
          @click="toggleTheme"
          :title="isDark ? 'Tema terang' : 'Tema gelap'"
          class="tool-btn"
        >
          <svg
            v-if="isDark"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.364l-.707.707M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <svg
            v-else
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
            />
          </svg>
        </button>
        <button @click="printCV" title="Cetak" class="tool-btn">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
            />
          </svg>
        </button>
        <button @click="downloadPDF" title="Unduh PDF" class="tool-btn" :disabled="exporting">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
            />
          </svg>
        </button>
      </div>

      <div class="sheet-frame" :style="frameStyle">
        <article id="cv-sheet" ref="sheet" class="sheet" :style="sheetStyle">
          <header class="cv-header">
            <h1 class="cv-name">{{ cv.name }}</h1>
            <p class="cv-tagline">{{ cv.tagline }}</p>
          </header>

          <div class="cv-body">
            <main class="cv-main">
              <h2 class="cv-section-title">{{ cv.labels.experience }}</h2>
              <div class="cv-timeline">
                <section v-for="(exp, index) in cv.experiences" :key="index" class="cv-job">
                  <div v-for="(role, rIndex) in exp.roles" :key="rIndex" class="cv-job-head">
                    <h3>
                      <span class="cv-company" v-if="rIndex === 0">{{ exp.company }}</span>
                      <span class="cv-role">{{ role.title }}</span>
                    </h3>
                    <span class="cv-period">{{ role.period }}</span>
                  </div>
                  <ul class="cv-bullets">
                    <li v-for="(bullet, bIndex) in exp.bullets" :key="bIndex">{{ bullet }}</li>
                  </ul>
                </section>
              </div>
              <section class="cv-block">
                <h2 class="cv-section-title">{{ cv.labels.projects }}</h2>
                <div v-for="project in cv.selectedProjects" :key="project.title" class="cv-project">
                  <h3>{{ project.title }}</h3>
                  <p>{{ project.description }}</p>
                </div>
              </section>
            </main>

            <aside class="cv-side">
              <section>
                <h2 class="cv-section-title">{{ cv.labels.contact }}</h2>
                <ul class="cv-contact">
                  <li>
                    <a :href="`mailto:${cv.contact.email}`">{{ cv.contact.email }}</a>
                  </li>
                  <li>{{ cv.contact.phone }}</li>
                  <li>
                    <a :href="`https://${cv.contact.linkedin}`">{{ cv.contact.linkedin }}</a>
                  </li>
                  <li>
                    <a :href="`https://${cv.contact.github}`">{{ cv.contact.github }}</a>
                  </li>
                  <li>
                    <a :href="`https://${cv.contact.website}`">{{ cv.contact.website }}</a>
                  </li>
                </ul>
              </section>

              <section>
                <h2 class="cv-section-title">{{ cv.labels.skills }}</h2>
                <div v-for="item in cv.skillGroups" :key="item.title" class="cv-side-item">
                  <h3>{{ item.title }}</h3>
                  <p>{{ item.content }}</p>
                </div>
              </section>

              <section>
                <h2 class="cv-section-title">{{ cv.labels.education }}</h2>
                <div class="cv-side-item">
                  <h3>{{ cv.education.school }}</h3>
                  <p>{{ cv.education.degree }}</p>
                </div>
              </section>

              <section>
                <h2 class="cv-section-title">{{ cv.labels.interests }}</h2>
                <ul class="cv-tags">
                  <li v-for="tag in cv.interests" :key="tag">{{ tag }}</li>
                </ul>
              </section>
            </aside>
          </div>
        </article>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { toJpeg } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { cvByLang, type Lang } from './data/cvData';

// A4 at 96 dpi. The sheet is always rendered at this exact size, so what is
// on screen is what gets printed and exported.
const A4_W = 794;
const A4_H = 1123;

const LANG_KEY = 'cv-lang-wibowo';
const lang = ref<Lang>('id');
const cv = computed(() => cvByLang[lang.value]);
const applyLang = () => {
  document.documentElement.lang = lang.value;
  document.title = `${cv.value.name} - ${lang.value === 'id' ? 'CV' : 'Resume'}`;
};
const toggleLang = () => {
  lang.value = lang.value === 'id' ? 'en' : 'id';
  applyLang();
  try {
    localStorage.setItem(LANG_KEY, lang.value);
  } catch {
    /* storage unavailable */
  }
};
const loadLang = () => {
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(LANG_KEY);
  } catch {
    /* storage unavailable */
  }
  const pick = fromUrl ?? saved;
  lang.value = pick === 'en' ? 'en' : 'id';
  applyLang();
};
const sheet = ref<HTMLElement | null>(null);
const scale = ref(1);
const exporting = ref(false);

// Dark theme is for viewing only: print (see style.css) and PDF export
// always use the light sheet.
const THEME_KEY = 'cv-theme-wibowo';
const isDark = ref(false);
const applyTheme = () => {
  document.documentElement.dataset.theme = isDark.value ? 'dark' : 'light';
};
const toggleTheme = () => {
  isDark.value = !isDark.value;
  applyTheme();
  try {
    localStorage.setItem(THEME_KEY, isDark.value ? 'dark' : 'light');
  } catch {
    /* storage unavailable */
  }
};
const loadTheme = () => {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(THEME_KEY);
  } catch {
    /* storage unavailable */
  }
  isDark.value = saved
    ? saved === 'dark'
    : window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme();
};

const fitToViewport = () => {
  const available = window.innerWidth - 32;
  scale.value = Math.min(1, available / A4_W);
};

const sheetStyle = computed(() => ({
  transform: scale.value < 1 ? `scale(${scale.value})` : undefined,
}));
const frameStyle = computed(() => ({
  width: `${A4_W * scale.value}px`,
  height: `${A4_H * scale.value}px`,
}));

const printCV = () => window.print();

const downloadPDF = async () => {
  if (!sheet.value || exporting.value) return;
  exporting.value = true;
  const prevScale = scale.value;
  scale.value = 1;
  document.documentElement.dataset.theme = 'light';
  try {
    await document.fonts.ready;
    await new Promise((r) => setTimeout(r, 50));

    // html-to-image renders through the browser's own engine (SVG
    // foreignObject), so the PDF matches the sheet on screen exactly.
    const image = await toJpeg(sheet.value, {
      quality: 0.92,
      pixelRatio: 2,
      width: A4_W,
      height: A4_H,
      backgroundColor: '#ffffff',
      style: { transform: 'none', boxShadow: 'none' },
    });

    const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait', compress: true });
    pdf.addImage(image, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');
    pdf.save(`CV_Wibowo_Sulistiyo_${lang.value.toUpperCase()}.pdf`);
  } catch (err) {
    console.error('PDF Export failed:', err);
    alert('PDF Export gagal. Buka Console untuk detail error.');
  } finally {
    scale.value = prevScale;
    applyTheme();
    exporting.value = false;
  }
};

onMounted(() => {
  loadTheme();
  loadLang();
  fitToViewport();
  window.addEventListener('resize', fitToViewport);
});
onBeforeUnmount(() => window.removeEventListener('resize', fitToViewport));
</script>
