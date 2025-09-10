'use client';

import { useState } from 'react';
import Slider from './Slider';
import LoadImages from './LoadImages';

const DogImageSlider = () => {
  const [limit, setLimit] = useState(1);
  const [page, setPage] = useState(1);

  return (
    <div>
      <Slider name="limit" value={limit} onValueChange={setLimit} />
      <Slider name="page" value={page} onValueChange={setPage} />
      <LoadImages limit={limit} page={page} />
    </div>
  );
};

export default DogImageSlider;
