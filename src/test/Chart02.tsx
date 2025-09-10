import {
	Chart as ChartJS,
	CategoryScale,
	LinearScale,
	PointElement,
	LineElement,
	Title,
	Tooltip,
	Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
	CategoryScale,
	LinearScale,
	PointElement,
	LineElement,
	Title,
	Tooltip,
	Legend
);

const options = {
	responsive: true,
	interaction: {
		mode: 'index' as const,
		intersect: false,
	},
	stacked: false,
	plugins: {
		title: {
			display: true,
			text: 'Chart.js Line Chart - Multi Axis',
		},
	},
	scales: {
		y: {
			type: 'linear' as const,
			display: true,
			position: 'left' as const,
		},
		y1: {
			type: 'linear' as const,
			display: true,
			position: 'right' as const,
			grid: {
				drawOnChartArea: false,
			},
		},
	},
};

const labels = ['January', 'February', 'March', 'April', 'May', 'June', 'July'];

const getRandomData = (length: number, min = -1000, max = 1000) =>
	Array.from({ length }, () => Math.floor(Math.random() * (max - min + 1)) + min);

export const data = {
	labels,
	datasets: [
		{
			label: 'Dataset 1',
			data: getRandomData(labels.length),
			borderColor: 'rgb(255, 99, 132)',
			backgroundColor: 'rgba(255, 99, 132, 0.5)',
			yAxisID: 'y',
		},
		{
			label: 'Dataset 2',
			data: getRandomData(labels.length),
			borderColor: 'rgb(53, 162, 235)',
			backgroundColor: 'rgba(53, 162, 235, 0.5)',
			yAxisID: 'y1',
		},
	],
};

function Chart02() {
	return <Line options={options} data={data} />;
}

export default Chart02;
