const axios = require('axios');
const Disease = require('../models/Disease');

const fetchAndStoreData = async () => {
  try {
    console.log("Fetching real data...");

    const res = await axios.get(
      'https://disease.sh/v3/covid-19/countries'
    );

    const data = res.data;

    // ✅ DELETE OLD DATA ONCE (IMPORTANT)
    await Disease.deleteMany({ disease: "COVID-19" });

    const newData = data.map(item => ({
      disease: "COVID-19",

      region: {
        country: item.country,
        state: "N/A",
        district: "N/A"
      },

      stats: {
        cases: item.cases,
        recovered: item.recovered,
        deaths: item.deaths,
        active: item.active
      },

      date: new Date()
    }));

    // ✅ INSERT ALL DATA AT ONCE (FAST + CLEAN)
    await Disease.insertMany(newData);

    console.log("Data stored successfully ✅");

  } catch (error) {
    console.log("Error fetching data:", error.message);
  }
};

module.exports = fetchAndStoreData;