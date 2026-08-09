import { ALL_LOCALES } from '@/lib/configs';
import defaultMessages from '../messages/en.json';
import turkmenistanMessages from '../messages/turkmenistan/en.json';
import tajikistanMessages from '../messages/tajikistan/en.json';

type DefaultMessages = typeof defaultMessages;
type TurkmenistanMessages = typeof turkmenistanMessages;
type TajikistanMessages = typeof tajikistanMessages;

type AllMessages = DefaultMessages & TurkmenistanMessages & TajikistanMessages;

declare module 'next-intl' {
  interface AppConfig {
    Messages: AllMessages;
    Locale: (typeof ALL_LOCALES)[number];
  }
}
