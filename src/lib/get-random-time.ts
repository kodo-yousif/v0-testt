const getRandomTime = (min: number, max: number) => {
  const random = Math.random() * (max - min) + min;

  return parseFloat(random.toFixed(2)) * 1000;
};

export default getRandomTime;
