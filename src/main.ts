import { createApp } from 'vue';
import { createVuetify } from 'vuetify';
import { md3 } from 'vuetify/blueprints';
import { VApp, VBtn, VDialog, VMenu, VList, VListItem, VSnackbar } from 'vuetify/components';
import { Ripple } from 'vuetify/directives';
import 'vuetify/styles';
import './style.css';
import App from './App.vue';

const vuetify = createVuetify({
  blueprint: md3,
  components: { VApp, VBtn, VDialog, VMenu, VList, VListItem, VSnackbar },
  directives: { Ripple },
  defaults: {
    VBtn: { rounded: 'pill', elevation: 0, style: 'text-transform: none; letter-spacing: 0' },
  },
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        dark: false,
        colors: {
          primary: '#007c69',
          secondary: '#385977',
          surface: '#ffffff',
          background: '#e1f2ef',
          'surface-variant': '#d6ebe7',
          'on-surface': '#162f35',
          'on-background': '#162f35',
          'on-primary': '#ffffff',
          'on-secondary': '#ffffff',
          error: '#b64c35',
          'on-error': '#ffffff',
        },
      },
      dark: {
        dark: true,
        colors: {
          primary: '#70e3c4',
          secondary: '#d4b66a',
          surface: '#142e37',
          background: '#0c2027',
          'surface-variant': '#213c44',
          'on-surface': '#edf9fa',
          'on-background': '#edf9fa',
          'on-primary': '#0c2027',
          'on-secondary': '#0c2027',
          error: '#ec9985',
          'on-error': '#402620',
        },
      },
    },
  },
});

createApp(App).use(vuetify).mount('#app');
