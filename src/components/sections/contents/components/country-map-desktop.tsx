'use client';

import CustomImage from '@/components/general/custom-image';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import InfoBox from './country-map-info-box';
import { useTranslations } from 'next-intl';
import { useImageMap } from '@/hooks/useImageMap';
import { countriesData } from '../country-map';
import { CtaData } from '@/components/sections/components/cta-button';

export default function CountryMapDesktop({ ctas }: { ctas: CtaData[] }) {
  const [selectedMap, setSelectedMap] = useState(1);

  const t = useTranslations();

  useImageMap();

  return (
    <div className="relative mt-4 hidden lg:block">
      <div
        className={cn(
          'absolute top-[-8%] right-[10%] z-10 flex w-fit flex-col gap-2 transition-opacity duration-300 lg:right-[12%] xl:right-[15%] 2xl:right-[20%]',
          { hidden: selectedMap !== 1 }
        )}
      >
        <InfoBox
          data={[...countriesData[0].data]}
          flag={countriesData[0].flag}
          country={countriesData[0].name}
          cta={ctas?.[0]}
          buttonText={ctas?.[0]?.text || t('General.visit the website')}
        />
        <div className="pointer-events-none mt-[0%] ml-[2%] flex w-fit flex-col items-center">
          <div className="size-2.5 rounded-full bg-[#ff0000]" />
          <div className="-mt-1.25 h-5 w-0.5 bg-[#ff0000] xl:h-12.5" />
        </div>
      </div>

      <CustomImage
        StaticIImage
        src={countriesData[0].image}
        className={cn(
          'pointer-events-none absolute top-0 left-1/2 aspect-584/395 h-auto w-[37.5%] translate-x-[-52%] saturate-0 transition-all duration-300',
          {
            'saturate-100': selectedMap === 1,
            'opacity-85': selectedMap !== -1 && selectedMap !== 1,
          }
        )}
      />

      <div
        className={cn(
          'absolute -top-4 right-[17%] z-10 flex w-fit flex-col gap-2 transition-opacity duration-300 xl:top-[4%]',
          { hidden: selectedMap !== 2 }
        )}
      >
        <InfoBox
          data={[...countriesData[1].data]}
          flag={countriesData[1].flag}
          country={countriesData[1].name}
          cta={ctas?.[1]}
          buttonText={ctas?.[1]?.text || t('General.visit the website')}
        />
        <div className="pointer-events-none ml-[70%] flex w-fit flex-col items-center 2xl:ml-[60%]">
          <div className="size-2.5 rounded-full bg-[#ff0000]" />
          <div className="-mt-1.25 h-11 w-0.5 bg-[#ff0000] xl:h-25" />
        </div>
      </div>

      <CustomImage
        StaticIImage
        src={countriesData[1].image}
        className={cn(
          'pointer-events-none absolute right-0 bottom-[16.5%] aspect-274/199 h-auto w-[17.61%] translate-x-[-113%] saturate-0 transition-all duration-300',
          {
            'saturate-100': selectedMap === 2,
            'opacity-85': selectedMap !== -1 && selectedMap !== 2,
          }
        )}
      />

      <div
        className={cn(
          'absolute top-[-10%] left-[8%] z-10 flex w-fit flex-col transition-opacity duration-300 xl:top-2 xl:left-[5%]',
          { hidden: selectedMap !== 3 }
        )}
      >
        <InfoBox
          data={[...countriesData[2].data]}
          flag={countriesData[2].flag}
          country={countriesData[2].name}
          cta={ctas?.[2]}
          buttonText={ctas?.[2]?.text || t('General.visit the website')}
        />
        <div className="pointer-events-none mt-[6%] flex flex-col items-center">
          <div className="size-2.5 rounded-full bg-[#ff0000]" />
          <div className="-mt-1.25 h-5 w-0.5 bg-[#ff0000]" />
          <div className="h-0.5 w-25 translate-x-[calc(50%-1px)] bg-[#ff0000] xl:w-50" />
        </div>
      </div>

      <CustomImage
        StaticIImage
        src={countriesData[2].image}
        className={cn(
          'pointer-events-none absolute bottom-[0%] left-[7.5%] aspect-568/370 h-auto w-[36.438%] translate-x-[34%] saturate-0 transition-all duration-300',
          {
            'saturate-100': selectedMap === 3,
            'opacity-85': selectedMap !== -1 && selectedMap !== 3,
          }
        )}
      />
      <CustomImage
        StaticIImage
        useMap="#regions"
        src="/general-use/lands-background.avif"
        className="mx-auto mt-16 aspect-937/559 h-auto w-[60%]"
      />

      <map name="regions">
        <area
          shape="poly"
          alt="Uzbekistan"
          title="Uzbekistan"
          className="cursor-pointer"
          onMouseEnter={() => setSelectedMap(1)}
          coords="557,455,549,470,531,466,504,474,494,488,483,484,465,470,465,449,469,429,471,398,463,349,457,332,444,304,440,279,432,261,444,240,459,220,457,191,451,164,447,133,443,107,449,88,464,82,665,0,687,0,712,6,745,10,755,16,774,21,804,27,812,33,819,47,839,49,851,51,870,64,890,66,909,68,940,90,956,107,972,123,989,140,1001,158,1011,189,1028,205,1048,203,1085,201,1135,199,1145,195,1204,195,1227,170,1239,172,1276,228,1309,248,1325,279,1344,310,1358,312,1360,351,1364,388,1401,414,1409,445,1438,460,1448,517,1467,517,1475,548,1504,550,1543,564,1532,540,1559,533,1578,507,1571,490,1590,490,1608,464,1623,466,1656,417,1680,408,1686,423,1678,445,1680,462,1701,453,1709,464,1721,455,1719,482,1750,472,1760,484,1787,484,1787,507,1809,511,1844,515,1848,536,1834,550,1828,564,1816,574,1818,593,1828,607,1824,620,1811,632,1791,624,1775,616,1770,599,1744,601,1719,593,1701,566,1672,574,1662,599,1645,605,1629,622,1610,630,1615,652,1610,673,1596,683,1582,700,1563,706,1547,724,1522,735,1500,737,1506,761,1524,780,1549,813,1541,827,1557,835,1561,860,1555,878,1539,899,1522,938,1512,952,1483,940,1463,938,1453,899,1420,889,1381,873,1295,838,1278,815,1293,791,1284,762,1243,743,1215,733,1048,630,1028,626,985,528,970,530,944,479,829,475,815,466,778,386,722,382,696,337,655,349,585,399,589,415,562,419,554,436"
        />
        <area
          shape="poly"
          alt="tajikistan"
          title="tajikistan"
          className="cursor-pointer"
          onMouseEnter={() => setSelectedMap(2)}
          coords="1998,733,1943,723,1937,698,1891,703,1865,664,1828,701,1783,737,1777,783,1723,813,1668,842,1672,887,1703,904,1707,936,1723,963,1701,1004,1682,1051,1703,1072,1768,1039,1799,1051,1832,1023,1846,1039,1953,957,1971,961,1959,990,1967,1047,1974,1109,1990,1115,2021,1097,2054,1068,2074,1076,2127,1031,2187,1023,2234,1023,2244,1035,2287,1000,2306,992,2283,951,2265,920,2244,869,2158,863,2127,869,2138,822,2088,795,2029,803,2006,795"
        />
        <area
          shape="poly"
          alt="turkmenistan"
          title="turkmenistan"
          className="cursor-pointer"
          onMouseEnter={() => setSelectedMap(3)}
          coords="1393,1103,1383,1060,1219,998,1215,916,1163,906,981,787,956,789,868,635,739,625,702,545,640,535,608,500,558,502,464,586,468,615,402,643,386,584,337,572,290,557,181,475,111,471,82,477,54,471,15,516,25,533,66,508,107,510,123,543,152,570,177,611,152,623,123,623,103,631,70,625,50,639,19,645,15,680,33,701,62,725,60,748,68,771,80,789,107,812,103,844,111,881,115,904,101,939,136,963,154,978,195,968,220,994,247,992,265,959,304,945,345,896,404,896,431,908,470,912,489,931,542,949,573,980,589,1007,616,1033,642,1048,675,1076,687,1107,710,1119,735,1105,753,1148,802,1158,819,1183,813,1206,827,1273,878,1325,917,1347,970,1306,991,1308,1028,1263,1071,1286,1085,1242,1077,1218,1172,1169,1210,1128,1245,1107,1266,1093,1315,1115,1358,1126"
        />
      </map>
    </div>
  );
}
