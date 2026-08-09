'use client';

import SectionHeading from '@/components/general/section-heading';
import { ModelsInteriorMobile } from './components/models-interior-mobile';
import ModelsInteriorDesktop from './components/models-interior-desktop';
import { MODEL_QUERY_PARAM_KEY } from '@/store/static-variables';
import { useSearchParams } from 'next/navigation';
import { useCarModels } from '@/contexts/cms-data-context';

export default function ModelsInterior() {
  const carModels = useCarModels();

  const searchParams = useSearchParams();

  const selectedCarId = searchParams.get(MODEL_QUERY_PARAM_KEY) || '';

  const selectedCarIndex = carModels.models.findIndex(
    model => model?.id === selectedCarId
  );

  const selectedCar =
    selectedCarIndex >= 0
      ? carModels.models[selectedCarIndex]
      : carModels.models[0];

  const interior = selectedCar?.interior;

  if (!interior || !interior?.title || !interior.description) return null;

  return (
    <section id="model-info" className="container">
      <SectionHeading title={interior?.title} />

      <div className="standard-padding">
        <ModelsInteriorMobile
          key={`mobile-${selectedCar?.id || 'default'}`}
          slides={interior}
        />
        <ModelsInteriorDesktop
          key={`desktop-${selectedCar?.id || 'default'}`}
          slides={interior}
        />
        <div
          className="paragraph"
          dangerouslySetInnerHTML={{ __html: interior?.description || '' }}
        />
      </div>
    </section>
  );
}
