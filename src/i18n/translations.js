export const LANGUAGES = [
  { code: 'en', abbr: 'EN', label: 'English' },
  { code: 'hi', abbr: 'HI', label: 'Hindi' },
  { code: 'mr', abbr: 'MR', label: 'Marathi' }
];

// Simple translation dictionary.
// Keys are kept stable so UI components can stay clean.
export const translations = {
  en: {
    appTitle: 'Smart Governance Portal',
    appSubtitle: 'Citizen Services Dashboard',

    searchPlaceholder: 'Search services or locations...',

    tooltipNotifications: 'View notifications',
    tooltipProfile: 'View profile',
    tooltipSelectLanguage: 'Select Language',
    tooltipSwitchLanguage: 'Switch Interface Language',

    citizenServicesTitle: 'Citizen Services',
    citizenServicesSubtitle: 'Quick access to key municipal services',

    newRequestTitle: 'New Service Request',
    newRequestSubtitle: 'Submit a request for your municipal service needs',
    formServiceLabel: 'Service',
    formServicePlaceholder: 'Select a service',
    formLocationLabel: 'Location (GPS)',
    formLocationPlaceholder: 'Use the button to detect your current GPS location',
    formUseCurrentLocation: 'Use current location',
    formDetectingLocation: 'Detecting…',
    formLocationHint: 'Your location will be captured via GPS for accurate routing.',
    formUploadLabel: 'Upload image (optional)',
    formChooseFile: 'Choose file',
    formNoFileSelected: 'No file selected',
    formUploadTooltip: 'Upload an optional image file',
    formDescriptionLabel: 'Description',
    formDescriptionPlaceholder: 'Describe the issue or request in detail...',
    formSubmit: 'Submit Request',
    formSubmitting: 'Submitting...',
    formSubmitTooltip: 'Submit this service request',
    formTrackingHint: 'Your request will be assigned a tracking ID after submission.',

    announcementsTitle: 'Announcements',
    announcementsSubtitle: 'Latest updates from your municipal corporation',
    announcementNewChip: 'New',
    announcementTooltip: 'Click to read full announcement',

    requestsTitle: 'My Requests',
    requestsSubtitle: 'Track the status of your submitted requests',
    requestsFooter: (count) => `Showing ${count} request${count === 1 ? '' : 's'}`,
    tableId: 'ID',
    tableService: 'Service',
    tableLocation: 'Location',
    tableStatus: 'Status',
    requestsEmpty: 'No requests found. Submit a new request to see it here.',

    statusPending: 'Pending',
    statusInProgress: 'In Progress',
    statusResolved: 'Resolved',

    services: {
      water: {
        name: 'Water Supply',
        description: 'Access and manage your water supply related services.',
        actionLabel: 'Report Issue'
      },
      electricity: {
        name: 'Electricity',
        description: 'Access and manage your electricity related services.',
        actionLabel: 'Report Issue'
      },
      sanitation: {
        name: 'Sanitation',
        description: 'Access and manage your sanitation related services.',
        actionLabel: 'Request Service'
      },
      'property-tax': {
        name: 'Property Tax',
        description: 'Access and manage your property tax related services.',
        actionLabel: 'Pay Now'
      },
      'damaged-road': {
        name: 'Damaged Road',
        description: 'Report damaged roads or potholes in your area.',
        actionLabel: 'Report Issue'
      },
      'street-light-issue': {
        name: 'Street Light Issue',
        description: 'Report street light issues: no light or faulty lights in your area.',
        actionLabel: 'Report Issue'
      }
    },

    announcements: {
      waterMaintenanceTitle: 'Water supply maintenance',
      waterMaintenanceDesc:
        'Scheduled maintenance in Sector 12 on 15th March, 10 AM - 4 PM.',
      propertyTaxDeadlineTitle: 'Property tax deadline',
      propertyTaxDeadlineDesc:
        'Last date to pay property tax for FY 2025–26 is 31st March.',
      cityCleanupTitle: 'City clean-up drive',
      cityCleanupDesc: 'Join the city-wide clean-up drive this Sunday, 7 AM onwards.'
    }
  },

  hi: {
    appTitle: 'स्मार्ट गवर्नेंस पोर्टल',
    appSubtitle: 'नागरिक सेवाएँ डैशबोर्ड',

    searchPlaceholder: 'सेवाएँ या स्थान खोजें...',

    tooltipNotifications: 'सूचनाएँ देखें',
    tooltipProfile: 'प्रोफ़ाइल देखें',
    tooltipSelectLanguage: 'भाषा चुनें',
    tooltipSwitchLanguage: 'इंटरफेस भाषा बदलें',

    citizenServicesTitle: 'नागरिक सेवाएँ',
    citizenServicesSubtitle: 'मुख्य नगर सेवाओं तक त्वरित पहुँच',

    newRequestTitle: 'नई सेवा अनुरोध',
    newRequestSubtitle: 'अपनी नगर सेवा आवश्यकताओं के लिए अनुरोध भेजें',
    formServiceLabel: 'सेवा',
    formServicePlaceholder: 'सेवा चुनें',
    formLocationLabel: 'स्थान (GPS)',
    formLocationPlaceholder: 'अपने वर्तमान GPS स्थान का पता लगाने के लिए बटन दबाएँ',
    formUseCurrentLocation: 'वर्तमान स्थान उपयोग करें',
    formDetectingLocation: 'ढूँढ रहे हैं…',
    formLocationHint: 'सटीक रूटिंग के लिए आपका स्थान GPS से लिया जाएगा।',
    formUploadLabel: 'छवि अपलोड करें (वैकल्पिक)',
    formChooseFile: 'फ़ाइल चुनें',
    formNoFileSelected: 'कोई फ़ाइल चयनित नहीं',
    formUploadTooltip: 'वैकल्पिक छवि फ़ाइल अपलोड करें',
    formDescriptionLabel: 'विवरण',
    formDescriptionPlaceholder: 'समस्या या अनुरोध का विवरण लिखें...',
    formSubmit: 'अनुरोध भेजें',
    formSubmitting: 'भेज रहे हैं...',
    formSubmitTooltip: 'यह सेवा अनुरोध भेजें',
    formTrackingHint: 'भेजने के बाद आपको एक ट्रैकिंग ID मिलेगी।',

    announcementsTitle: 'घोषणाएँ',
    announcementsSubtitle: 'नगर निगम से नवीनतम अपडेट',
    announcementNewChip: 'नया',
    announcementTooltip: 'पूरी घोषणा पढ़ने के लिए क्लिक करें',

    requestsTitle: 'मेरे अनुरोध',
    requestsSubtitle: 'अपने अनुरोधों की स्थिति ट्रैक करें',
    requestsFooter: (count) => `${count} अनुरोध दिखाए जा रहे हैं`,
    tableId: 'ID',
    tableService: 'सेवा',
    tableLocation: 'स्थान',
    tableStatus: 'स्थिति',
    requestsEmpty: 'कोई अनुरोध नहीं मिला। नया अनुरोध भेजें।',

    statusPending: 'लंबित',
    statusInProgress: 'प्रगति में',
    statusResolved: 'समाधान हो गया',

    services: {
      water: {
        name: 'जल आपूर्ति',
        description: 'जल आपूर्ति से संबंधित सेवाएँ प्रबंधित करें।',
        actionLabel: 'समस्या रिपोर्ट करें'
      },
      electricity: {
        name: 'बिजली',
        description: 'बिजली से संबंधित सेवाएँ प्रबंधित करें।',
        actionLabel: 'समस्या रिपोर्ट करें'
      },
      sanitation: {
        name: 'स्वच्छता',
        description: 'स्वच्छता से संबंधित सेवाएँ प्रबंधित करें।',
        actionLabel: 'सेवा अनुरोध'
      },
      'property-tax': {
        name: 'संपत्ति कर',
        description: 'संपत्ति कर से संबंधित सेवाएँ प्रबंधित करें।',
        actionLabel: 'अभी भुगतान करें'
      },
      'damaged-road': {
        name: 'खराब सड़क',
        description: 'खराब सड़क या गड्ढों की रिपोर्ट करें।',
        actionLabel: 'समस्या रिपोर्ट करें'
      },
      'street-light-issue': {
        name: 'स्ट्रीट लाइट समस्या',
        description: 'स्ट्रीट लाइट की समस्या (लाइट नहीं/खराब) रिपोर्ट करें।',
        actionLabel: 'समस्या रिपोर्ट करें'
      }
    },

    announcements: {
      waterMaintenanceTitle: 'जल आपूर्ति रखरखाव',
      waterMaintenanceDesc:
        'सेक्टर 12 में 15 मार्च, 10 AM - 4 PM तक निर्धारित रखरखाव।',
      propertyTaxDeadlineTitle: 'संपत्ति कर की अंतिम तिथि',
      propertyTaxDeadlineDesc:
        'FY 2025–26 के लिए संपत्ति कर भुगतान की अंतिम तिथि 31 मार्च है।',
      cityCleanupTitle: 'शहर सफाई अभियान',
      cityCleanupDesc: 'इस रविवार, सुबह 7 बजे से शहर सफाई अभियान में शामिल हों।'
    }
  },

  mr: {
    appTitle: 'स्मार्ट गव्हर्नन्स पोर्टल',
    appSubtitle: 'नागरिक सेवा डॅशबोर्ड',

    searchPlaceholder: 'सेवा किंवा ठिकाण शोधा...',

    tooltipNotifications: 'सूचना पहा',
    tooltipProfile: 'प्रोफाइल पहा',
    tooltipSelectLanguage: 'भाषा निवडा',
    tooltipSwitchLanguage: 'इंटरफेसची भाषा बदला',

    citizenServicesTitle: 'नागरिक सेवा',
    citizenServicesSubtitle: 'मुख्य महानगरपालिका सेवांसाठी जलद प्रवेश',

    newRequestTitle: 'नवीन सेवा विनंती',
    newRequestSubtitle: 'आपल्या महानगरपालिका सेवांसाठी विनंती सादर करा',
    formServiceLabel: 'सेवा',
    formServicePlaceholder: 'सेवा निवडा',
    formLocationLabel: 'ठिकाण (GPS)',
    formLocationPlaceholder: 'आपले सध्याचे GPS ठिकाण मिळवण्यासाठी बटण दाबा',
    formUseCurrentLocation: 'सध्याचे ठिकाण वापरा',
    formDetectingLocation: 'शोधत आहे…',
    formLocationHint: 'अचूक मार्गदर्शनासाठी तुमचे ठिकाण GPSद्वारे घेतले जाईल.',
    formUploadLabel: 'प्रतिमा अपलोड करा (ऐच्छिक)',
    formChooseFile: 'फाइल निवडा',
    formNoFileSelected: 'कोणतीही फाइल निवडलेली नाही',
    formUploadTooltip: 'ऐच्छिक प्रतिमा फाइल अपलोड करा',
    formDescriptionLabel: 'वर्णन',
    formDescriptionPlaceholder: 'समस्या किंवा विनंती सविस्तर लिहा...',
    formSubmit: 'विनंती सादर करा',
    formSubmitting: 'सादर करत आहे...',
    formSubmitTooltip: 'ही सेवा विनंती सादर करा',
    formTrackingHint: 'सादर केल्यानंतर तुम्हाला ट्रॅकिंग ID मिळेल.',

    announcementsTitle: 'घोषणा',
    announcementsSubtitle: 'महानगरपालिकेकडून ताज्या सूचना',
    announcementNewChip: 'नवीन',
    announcementTooltip: 'पूर्ण घोषणा वाचण्यासाठी क्लिक करा',

    requestsTitle: 'माझ्या विनंत्या',
    requestsSubtitle: 'तुमच्या सादर केलेल्या विनंत्यांची स्थिती पहा',
    requestsFooter: (count) => `${count} विनंती${count === 1 ? '' : 'या'} दाखवत आहे`,
    tableId: 'ID',
    tableService: 'सेवा',
    tableLocation: 'ठिकाण',
    tableStatus: 'स्थिती',
    requestsEmpty: 'कोणतीही विनंती आढळली नाही. नवीन विनंती सादर करा.',

    statusPending: 'प्रलंबित',
    statusInProgress: 'प्रगतीपथावर',
    statusResolved: 'निकाली काढले',

    services: {
      water: {
        name: 'पाणीपुरवठा',
        description: 'पाणीपुरवठ्यासंबंधित सेवा वापरा आणि व्यवस्थापित करा.',
        actionLabel: 'समस्या नोंदवा'
      },
      electricity: {
        name: 'वीज',
        description: 'वीजेसंबंधित सेवा वापरा आणि व्यवस्थापित करा.',
        actionLabel: 'समस्या नोंदवा'
      },
      sanitation: {
        name: 'स्वच्छता',
        description: 'स्वच्छतेसंबंधित सेवा वापरा आणि व्यवस्थापित करा.',
        actionLabel: 'सेवा विनंती'
      },
      'property-tax': {
        name: 'मालमत्ता कर',
        description: 'मालमत्ता करासंबंधित सेवा वापरा आणि व्यवस्थापित करा.',
        actionLabel: 'आता भरा'
      },
      'damaged-road': {
        name: 'खराब रस्ता',
        description: 'खराब रस्ता किंवा खड्डे यांची तक्रार नोंदवा.',
        actionLabel: 'समस्या नोंदवा'
      },
      'street-light-issue': {
        name: 'स्ट्रीट लाइट समस्या',
        description: 'स्ट्रीट लाइटची समस्या (बंद/खराब) याची तक्रार नोंदवा.',
        actionLabel: 'समस्या नोंदवा'
      }
    },

    announcements: {
      waterMaintenanceTitle: 'पाणीपुरवठा देखभाल',
      waterMaintenanceDesc:
        'सेक्टर 12 मध्ये 15 मार्च रोजी सकाळी 10 ते दुपारी 4 या वेळेत नियोजित देखभाल.',
      propertyTaxDeadlineTitle: 'मालमत्ता कराची अंतिम तारीख',
      propertyTaxDeadlineDesc:
        'FY 2025–26 साठी मालमत्ता कर भरण्याची अंतिम तारीख 31 मार्च आहे.',
      cityCleanupTitle: 'शहर स्वच्छता मोहीम',
      cityCleanupDesc:
        'या रविवारी सकाळी 7 वाजल्यापासून शहर स्वच्छता मोहिमेत सहभागी व्हा.'
    }
  }
};

