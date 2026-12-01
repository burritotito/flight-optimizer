/**
 * Minimal, explicit airport catalog: only airports the optimizer joins on need a time zone.
 * Time zones are IANA identifiers; Luxon resolves DST from them. An airport missing here blocks
 * a confirmed join instead of guessing.
 */
export interface Airport {
  iata: string;
  name: string;
  city: string;
  country: string; // ISO 3166-1 alpha-2
  tz: string;
}

const A = (iata: string, name: string, city: string, country: string, tz: string): Airport => ({ iata, name, city, country, tz });

const LIST: Airport[] = [
  A('AMS', 'Amsterdam Schiphol', 'Amsterdam', 'NL', 'Europe/Amsterdam'),
  A('EIN', 'Eindhoven', 'Eindhoven', 'NL', 'Europe/Amsterdam'),
  A('NRT', 'Tokyo Narita', 'Tokyo', 'JP', 'Asia/Tokyo'),
  A('HND', 'Tokyo Haneda', 'Tokyo', 'JP', 'Asia/Tokyo'),
  A('KIX', 'Osaka Kansai', 'Osaka', 'JP', 'Asia/Tokyo'),
  A('NGO', 'Nagoya Chubu', 'Nagoya', 'JP', 'Asia/Tokyo'),
  A('PEK', 'Beijing Capital', 'Beijing', 'CN', 'Asia/Shanghai'),
  A('PKX', 'Beijing Daxing', 'Beijing', 'CN', 'Asia/Shanghai'),
  A('PVG', 'Shanghai Pudong', 'Shanghai', 'CN', 'Asia/Shanghai'),
  A('SHA', 'Shanghai Hongqiao', 'Shanghai', 'CN', 'Asia/Shanghai'),
  A('XMN', 'Xiamen Gaoqi', 'Xiamen', 'CN', 'Asia/Shanghai'),
  A('CAN', 'Guangzhou Baiyun', 'Guangzhou', 'CN', 'Asia/Shanghai'),
  A('SZX', "Shenzhen Bao'an", 'Shenzhen', 'CN', 'Asia/Shanghai'),
  A('TFU', 'Chengdu Tianfu', 'Chengdu', 'CN', 'Asia/Shanghai'),
  A('CTU', 'Chengdu Shuangliu', 'Chengdu', 'CN', 'Asia/Shanghai'),
  A('CKG', 'Chongqing Jiangbei', 'Chongqing', 'CN', 'Asia/Shanghai'),
  A('HGH', 'Hangzhou Xiaoshan', 'Hangzhou', 'CN', 'Asia/Shanghai'),
  A('TAO', 'Qingdao Jiaodong', 'Qingdao', 'CN', 'Asia/Shanghai'),
  A('NKG', 'Nanjing Lukou', 'Nanjing', 'CN', 'Asia/Shanghai'),
  A('FOC', 'Fuzhou Changle', 'Fuzhou', 'CN', 'Asia/Shanghai'),
  A('WUH', 'Wuhan Tianhe', 'Wuhan', 'CN', 'Asia/Shanghai'),
  A('XIY', "Xi'an Xianyang", "Xi'an", 'CN', 'Asia/Shanghai'),
  A('KMG', 'Kunming Changshui', 'Kunming', 'CN', 'Asia/Shanghai'),
  A('ICN', 'Seoul Incheon', 'Seoul', 'KR', 'Asia/Seoul'),
  A('GMP', 'Seoul Gimpo', 'Seoul', 'KR', 'Asia/Seoul'),
  A('TPE', 'Taipei Taoyuan', 'Taipei', 'TW', 'Asia/Taipei'),
  A('TSA', 'Taipei Songshan', 'Taipei', 'TW', 'Asia/Taipei'),
  A('HKG', 'Hong Kong', 'Hong Kong', 'HK', 'Asia/Hong_Kong'),
];

const BY_IATA = new Map(LIST.map((a) => [a.iata, a]));

export function airport(iata: string): Airport | undefined {
  return BY_IATA.get(iata.toUpperCase());
}

export function airportTz(iata: string): string | null {
  return airport(iata)?.tz ?? null;
}

export function knownAirports(): Airport[] {
  return [...LIST];
}
