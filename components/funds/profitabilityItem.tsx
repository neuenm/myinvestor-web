interface ProfitabilityItemProps {
  label: string;
  value: number;
}

const ProfitabilityItem = ({ label, value }: ProfitabilityItemProps) => (
  <div className={`text-center text-xs`}>
    <p className='text-gray-500 mb-1'>{label}</p>
    <p className={`font-semibold ${value >= 0 ? 'text-green-600' : 'text-red-600'}`}>
      {(value * 100).toFixed(1)} %
    </p>
  </div>
);

export default ProfitabilityItem;
