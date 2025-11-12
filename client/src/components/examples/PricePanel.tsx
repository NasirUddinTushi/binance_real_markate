import PricePanel from '../PricePanel';

export default function PricePanelExample() {
  return (
    <PricePanel
      open={269.09}
      high={273.58}
      low={268.12}
      close={269.43}
      volume="41.31M"
      change={0.96}
      changePercent={0.36}
    />
  );
}
