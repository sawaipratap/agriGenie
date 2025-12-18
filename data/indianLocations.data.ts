/**
 * Indian States and Cities Data
 * 
 * Comprehensive list of Indian states and major cities for accurate location selection
 */

export interface LocationData {
    state: string;
    cities: string[];
}

export const INDIAN_STATES_CITIES: LocationData[] = [
    {
        state: 'Andhra Pradesh',
        cities: ['Visakhapatnam', 'Vijayawada', 'Guntur', 'Nellore', 'Kurnool', 'Kadapa', 'Rajahmundry', 'Tirupati', 'Anantapur', 'Kakinada']
    },
    {
        state: 'Arunachal Pradesh',
        cities: ['Itanagar', 'Naharlagun', 'Pasighat', 'Tawang', 'Ziro', 'Bomdila']
    },
    {
        state: 'Assam',
        cities: ['Guwahati', 'Silchar', 'Dibrugarh', 'Jorhat', 'Nagaon', 'Tinsukia', 'Tezpur', 'Bongaigaon']
    },
    {
        state: 'Bihar',
        cities: ['Patna', 'Gaya', 'Bhagalpur', 'Muzaffarpur', 'Purnia', 'Darbhanga', 'Bihar Sharif', 'Arrah', 'Begusarai', 'Katihar']
    },
    {
        state: 'Chhattisgarh',
        cities: ['Raipur', 'Bhilai', 'Bilaspur', 'Korba', 'Durg', 'Rajnandgaon', 'Raigarh', 'Jagdalpur']
    },
    {
        state: 'Goa',
        cities: ['Panaji', 'Margao', 'Vasco da Gama', 'Mapusa', 'Ponda', 'Bicholim']
    },
    {
        state: 'Gujarat',
        cities: ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Jamnagar', 'Junagadh', 'Gandhinagar', 'Anand', 'Nadiad', 'Bharuch', 'Porbandar']
    },
    {
        state: 'Haryana',
        cities: ['Faridabad', 'Gurgaon', 'Panipat', 'Ambala', 'Yamunanagar', 'Rohtak', 'Hisar', 'Karnal', 'Sonipat', 'Panchkula']
    },
    {
        state: 'Himachal Pradesh',
        cities: ['Shimla', 'Dharamshala', 'Solan', 'Mandi', 'Kullu', 'Palampur', 'Hamirpur', 'Manali', 'Bilaspur', 'Nahan']
    },
    {
        state: 'Jharkhand',
        cities: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh', 'Dumka']
    },
    {
        state: 'Karnataka',
        cities: ['Bengaluru', 'Mysuru', 'Hubli', 'Mangaluru', 'Belagavi', 'Gulbarga', 'Davanagere', 'Bellary', 'Bijapur', 'Shimoga', 'Tumkur', 'Udupi']
    },
    {
        state: 'Kerala',
        cities: ['Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Kollam', 'Palakkad', 'Alappuzha', 'Kannur', 'Kottayam', 'Malappuram']
    },
    {
        state: 'Madhya Pradesh',
        cities: ['Indore', 'Bhopal', 'Jabalpur', 'Gwalior', 'Ujjain', 'Sagar', 'Dewas', 'Satna', 'Ratlam', 'Rewa', 'Katni', 'Singrauli']
    },
    {
        state: 'Maharashtra',
        cities: ['Mumbai', 'Pune', 'Nagpur', 'Thane', 'Nashik', 'Aurangabad', 'Solapur', 'Kolhapur', 'Amravati', 'Nanded', 'Sangli', 'Jalgaon', 'Akola', 'Latur']
    },
    {
        state: 'Manipur',
        cities: ['Imphal', 'Thoubal', 'Bishnupur', 'Churachandpur', 'Ukhrul']
    },
    {
        state: 'Meghalaya',
        cities: ['Shillong', 'Tura', 'Nongstoin', 'Jowai', 'Baghmara']
    },
    {
        state: 'Mizoram',
        cities: ['Aizawl', 'Lunglei', 'Champhai', 'Serchhip', 'Kolasib']
    },
    {
        state: 'Nagaland',
        cities: ['Kohima', 'Dimapur', 'Mokokchung', 'Tuensang', 'Wokha']
    },
    {
        state: 'Odisha',
        cities: ['Bhubaneswar', 'Cuttack', 'Rourkela', 'Berhampur', 'Sambalpur', 'Puri', 'Balasore', 'Bhadrak', 'Baripada']
    },
    {
        state: 'Punjab',
        cities: ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda', 'Mohali', 'Pathankot', 'Hoshiarpur', 'Moga', 'Sangrur']
    },
    {
        state: 'Rajasthan',
        cities: ['Jaipur', 'Jodhpur', 'Kota', 'Bikaner', 'Ajmer', 'Udaipur', 'Bhilwara', 'Alwar', 'Bharatpur', 'Sikar', 'Pali', 'Tonk']
    },
    {
        state: 'Sikkim',
        cities: ['Gangtok', 'Namchi', 'Gyalshing', 'Mangan', 'Rangpo']
    },
    {
        state: 'Tamil Nadu',
        cities: ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli', 'Tiruppur', 'Erode', 'Vellore', 'Thoothukudi', 'Thanjavur', 'Nagercoil']
    },
    {
        state: 'Telangana',
        cities: ['Hyderabad', 'Warangal', 'Nizamabad', 'Khammam', 'Karimnagar', 'Ramagundam', 'Mahbubnagar', 'Nalgonda', 'Adilabad']
    },
    {
        state: 'Tripura',
        cities: ['Agartala', 'Udaipur', 'Dharmanagar', 'Kailasahar', 'Belonia']
    },
    {
        state: 'Uttar Pradesh',
        cities: ['Lucknow', 'Kanpur', 'Ghaziabad', 'Agra', 'Varanasi', 'Meerut', 'Prayagraj', 'Bareilly', 'Aligarh', 'Moradabad', 'Saharanpur', 'Gorakhpur', 'Noida', 'Firozabad', 'Jhansi']
    },
    {
        state: 'Uttarakhand',
        cities: ['Dehradun', 'Haridwar', 'Roorkee', 'Haldwani', 'Rudrapur', 'Kashipur', 'Rishikesh', 'Nainital', 'Mussoorie']
    },
    {
        state: 'West Bengal',
        cities: ['Kolkata', 'Howrah', 'Durgapur', 'Asansol', 'Siliguri', 'Bardhaman', 'Malda', 'Baharampur', 'Habra', 'Kharagpur', 'Darjeeling']
    },
    {
        state: 'Andaman and Nicobar Islands',
        cities: ['Port Blair', 'Diglipur', 'Rangat', 'Car Nicobar']
    },
    {
        state: 'Chandigarh',
        cities: ['Chandigarh']
    },
    {
        state: 'Dadra and Nagar Haveli and Daman and Diu',
        cities: ['Daman', 'Diu', 'Silvassa']
    },
    {
        state: 'Delhi',
        cities: ['New Delhi', 'Delhi', 'Dwarka', 'Rohini', 'Saket', 'Karol Bagh', 'Connaught Place', 'Mayur Vihar']
    },
    {
        state: 'Jammu and Kashmir',
        cities: ['Srinagar', 'Jammu', 'Anantnag', 'Baramulla', 'Udhampur', 'Kathua', 'Sopore']
    },
    {
        state: 'Ladakh',
        cities: ['Leh', 'Kargil', 'Nubra', 'Zanskar']
    },
    {
        state: 'Lakshadweep',
        cities: ['Kavaratti', 'Agatti', 'Minicoy']
    },
    {
        state: 'Puducherry',
        cities: ['Puducherry', 'Karaikal', 'Mahe', 'Yanam']
    }
];

// Helper function to get all state names
export const getStateNames = (): string[] => {
    return INDIAN_STATES_CITIES.map(item => item.state);
};

// Helper function to get cities for a specific state
export const getCitiesForState = (stateName: string): string[] => {
    const state = INDIAN_STATES_CITIES.find(item => item.state === stateName);
    return state ? state.cities : [];
};

export default INDIAN_STATES_CITIES;
