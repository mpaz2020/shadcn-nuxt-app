<template>
    <div>
        <highchart v-if="data.length > 0" :options="chartOptions" />
    </div>
</template>

<script setup>

let props = defineProps(['currentCategory', 'data']);
let data = props.data || [];
let currentCategory = props.currentCategory || 'today';

let categories = {
    'today': [
        '00:00', '01:00', '02:00', '03:00', '04:00', '05:00', '06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '12:00',
        '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00', '23:00',
    ],
    'week': [
        'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'
    ],
    'year': [
        'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ]
}

const chartOptions = computed(() => ({
    chart: {
        type: 'line',
        animation: {
            enabled: false
        }
    },
    legend: {
        enabled: false
    },
    title: {
        text: ''
    },
    xAxis: {
        gridLineColor: 'transparent',
        categories: categories[currentCategory],
    },
    yAxis: {
        gridLineColor: 'transparent',
        title: {
            enabled: false,
            text: 'Temperature (°C)'
        }
    },
    plotOptions: {
        line: {
            marker: {
                enabled: false
            },
            dataLabels: {
                enabled: false
            },
            enableMouseTracking: true
        }
    },
    series: [{
        name: 'line',
        lineWidth: '4px',
        color: {
            linearGradient: {},
            stops: [
                [0, 'rgba(252,176,69,1)'],
                [0.33, 'rgba(253,29,29,1)'],
                [0.66, 'rgba(131,58,180,1)'],
                [0.1, 'rgba(29,217,83,1)']
            ]
        },
        data
    }
    ]
}))


onMounted(() => {
    const month = generateMonth();
    categories = { ...categories, month }
})

function generateMonth() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;

    // Obtener el último día del mes actual
    const lastDay = new Date(year, month, 0).getDate();

    // Crear un array con todos los días del mes actual
    const days = [];
    for (let day = 1; day <= lastDay; day++) {
        days.push(("0" + day).slice(-2) + '/' + ("0" + month).slice(-2));
    }

    return days;
}


</script>