// Configuration for each entity: fields, labels, columns
const entityConfig = {
  users: {
    title: '👤 Përdoruesit e Sistemit',
    endpoint: '/users',
    columns: ['emri', 'email', 'roli', 'created_at'],
    columnLabels: ['Emri', 'Email', 'Roli', 'Krijuar'],
    fields: [
      { name: 'emri', label: 'Emri i plotë', type: 'text', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'fjalekalimi', label: 'Fjalëkalimi', type: 'password', required: false, placeholder: 'Lini bosh për të mos ndryshuar' },
      { name: 'roli', label: 'Roli', type: 'select', required: true, options: [
        { value: 'admin', label: 'Admin' },
        { value: 'operator', label: 'Operator' },
        { value: 'user', label: 'Përdorues' }
      ]},
    ]
  },
  levels: {
    title: '🏢 Nivelet e Parkimit',
    endpoint: '/levels',
    columns: ['emri', 'kapaciteti', 'pershkrimi'],
    columnLabels: ['Emri', 'Kapaciteti', 'Përshkrimi'],
    fields: [
      { name: 'emri', label: 'Emri i nivelit', type: 'text', required: true },
      { name: 'kapaciteti', label: 'Kapaciteti (vende)', type: 'number', required: true },
      { name: 'pershkrimi', label: 'Përshkrimi', type: 'textarea', required: false },
    ]
  },
  spots: {
    title: '🅿️ Vendet e Parkimit',
    endpoint: '/spots',
    columns: ['numri', 'niveli_emri', 'tipi', 'statusi'],
    columnLabels: ['Numri', 'Niveli', 'Tipi', 'Statusi'],
    fields: [
      { name: 'numri', label: 'Numri i vendit', type: 'text', required: true },
      { name: 'niveli_id', label: 'Niveli', type: 'select_dynamic', endpoint: '/levels', valueField: 'id', labelField: 'emri', required: true },
      { name: 'tipi', label: 'Tipi', type: 'select', required: true, options: [
        { value: 'standard', label: 'Standard' },
        { value: 'i_vecante', label: 'I veçantë' },
        { value: 'elektrik', label: 'Elektrik' },
        { value: 'motoçiklete', label: 'Motoçikletë' },
      ]},
      { name: 'statusi', label: 'Statusi', type: 'select', required: true, options: [
        { value: 'lire', label: 'Lirë' },
        { value: 'zene', label: 'Zënë' },
        { value: 'rezervuar', label: 'Rezervuar' },
        { value: 'jashtë_shërbimit', label: 'Jashtë shërbimit' },
      ]},
    ]
  },
  customers: {
    title: '👨 Klientët',
    endpoint: '/customers',
    columns: ['emri', 'mbiemri', 'email', 'telefoni'],
    columnLabels: ['Emri', 'Mbiemri', 'Email', 'Telefoni'],
    fields: [
      { name: 'emri', label: 'Emri', type: 'text', required: true },
      { name: 'mbiemri', label: 'Mbiemri', type: 'text', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'telefoni', label: 'Telefoni', type: 'text', required: false },
      { name: 'adresa', label: 'Adresa', type: 'textarea', required: false },
    ]
  },
  vehicles: {
    title: '🚗 Automjetet',
    endpoint: '/vehicles',
    columns: ['targa', 'marka', 'modeli', 'tipi', 'klienti_emri'],
    columnLabels: ['Targa', 'Marka', 'Modeli', 'Tipi', 'Klienti'],
    fields: [
      { name: 'targa', label: 'Targa', type: 'text', required: true },
      { name: 'marka', label: 'Marka', type: 'text', required: false },
      { name: 'modeli', label: 'Modeli', type: 'text', required: false },
      { name: 'ngjyra', label: 'Ngjyra', type: 'text', required: false },
      { name: 'tipi', label: 'Tipi', type: 'select', required: true, options: [
        { value: 'veture', label: 'Veturë' },
        { value: 'kamion', label: 'Kamion' },
        { value: 'motoçiklete', label: 'Motoçikletë' },
        { value: 'autobus', label: 'Autobus' },
      ]},
      { name: 'klienti_id', label: 'Klienti', type: 'select_dynamic', endpoint: '/customers', valueField: 'id', labelField: 'emri', labelField2: 'mbiemri', required: true },
    ]
  },
  sessions: {
    title: '⏱️ Sesijonet e Parkimit',
    endpoint: '/sessions',
    columns: ['targa', 'vendi_numri', 'niveli_emri', 'hyrja', 'dalja', 'cmimi_total', 'statusi'],
    columnLabels: ['Targa', 'Vendi', 'Niveli', 'Hyrja', 'Dalja', 'Çmimi (€)', 'Statusi'],
    fields: [
      { name: 'automjeti_id', label: 'Automjeti', type: 'select_dynamic', endpoint: '/vehicles', valueField: 'id', labelField: 'targa', required: true },
      { name: 'vendi_id', label: 'Vendi i Parkimit', type: 'select_dynamic', endpoint: '/spots', valueField: 'id', labelField: 'numri', required: true },
      { name: 'tarifa_id', label: 'Tarifa', type: 'select_dynamic', endpoint: '/tariffs', valueField: 'id', labelField: 'emri', required: false },
      { name: 'hyrja', label: 'Koha e Hyrjes', type: 'datetime-local', required: true },
      { name: 'dalja', label: 'Koha e Daljes', type: 'datetime-local', required: false },
      { name: 'statusi', label: 'Statusi', type: 'select', required: true, options: [
        { value: 'aktiv', label: 'Aktiv' },
        { value: 'perfunduar', label: 'Përfunduar' },
        { value: 'anuluar', label: 'Anuluar' },
      ]},
      { name: 'shenime', label: 'Shënime', type: 'textarea', required: false },
    ]
  },
  subscriptions: {
    title: '📋 Abonimet',
    endpoint: '/subscriptions',
    columns: ['klienti_emri', 'targa', 'fillimi', 'mbarimi', 'tipi', 'cmimi', 'statusi'],
    columnLabels: ['Klienti', 'Targa', 'Fillimi', 'Mbarimi', 'Tipi', 'Çmimi (€)', 'Statusi'],
    fields: [
      { name: 'klienti_id', label: 'Klienti', type: 'select_dynamic', endpoint: '/customers', valueField: 'id', labelField: 'emri', labelField2: 'mbiemri', required: true },
      { name: 'automjeti_id', label: 'Automjeti', type: 'select_dynamic', endpoint: '/vehicles', valueField: 'id', labelField: 'targa', required: true },
      { name: 'vendi_id', label: 'Vendi i Rezervuar', type: 'select_dynamic', endpoint: '/spots', valueField: 'id', labelField: 'numri', required: false },
      { name: 'fillimi', label: 'Data e Fillimit', type: 'date', required: true },
      { name: 'mbarimi', label: 'Data e Mbarimit', type: 'date', required: true },
      { name: 'cmimi', label: 'Çmimi (€)', type: 'number', required: true },
      { name: 'tipi', label: 'Tipi', type: 'select', required: true, options: [
        { value: 'mujor', label: 'Mujor' },
        { value: 'tremujor', label: 'Tremujor' },
        { value: 'vjetor', label: 'Vjetor' },
      ]},
      { name: 'statusi', label: 'Statusi', type: 'select', required: true, options: [
        { value: 'aktiv', label: 'Aktiv' },
        { value: 'skaduar', label: 'Skaduar' },
        { value: 'anuluar', label: 'Anuluar' },
      ]},
    ]
  },
  invoices: {
    title: '🧾 Faturat',
    endpoint: '/invoices',
    columns: ['id', 'klienti_emri', 'shuma', 'tatimi', 'shuma_total', 'statusi', 'data_fatures'],
    columnLabels: ['#', 'Klienti', 'Shuma (€)', 'Tatimi (%)', 'Total (€)', 'Statusi', 'Data'],
    fields: [
      { name: 'klienti_id', label: 'Klienti', type: 'select_dynamic', endpoint: '/customers', valueField: 'id', labelField: 'emri', labelField2: 'mbiemri', required: true },
      { name: 'sesioni_id', label: 'Sesioni (opsional)', type: 'select_dynamic', endpoint: '/sessions', valueField: 'id', labelField: 'id', required: false },
      { name: 'shuma', label: 'Shuma (€)', type: 'number', required: true },
      { name: 'tatimi', label: 'Tatimi (%)', type: 'number', required: false },
      { name: 'data_skadencos', label: 'Data e Skadencos', type: 'date', required: false },
      { name: 'statusi', label: 'Statusi', type: 'select', required: true, options: [
        { value: 'papaguar', label: 'Papaguar' },
        { value: 'paguar', label: 'Paguar' },
        { value: 'anuluar', label: 'Anuluar' },
      ]},
      { name: 'shenime', label: 'Shënime', type: 'textarea', required: false },
    ]
  },
  payments: {
    title: '💳 Pagesat',
    endpoint: '/payments',
    columns: ['id', 'fatura_id', 'shuma', 'metoda', 'data_pageses'],
    columnLabels: ['#', 'Fatura #', 'Shuma (€)', 'Metoda', 'Data'],
    fields: [
      { name: 'fatura_id', label: 'Fatura', type: 'select_dynamic', endpoint: '/invoices', valueField: 'id', labelField: 'id', required: true },
      { name: 'shuma', label: 'Shuma (€)', type: 'number', required: true },
      { name: 'metoda', label: 'Metoda e Pagesës', type: 'select', required: true, options: [
        { value: 'kesh', label: 'Kesh' },
        { value: 'karte', label: 'Kartë' },
        { value: 'transfer', label: 'Transfer' },
        { value: 'online', label: 'Online' },
      ]},
      { name: 'referencat', label: 'Referenca', type: 'text', required: false },
      { name: 'shenime', label: 'Shënime', type: 'textarea', required: false },
    ]
  },
  tariffs: {
    title: '💰 Tarifat',
    endpoint: '/tariffs',
    columns: ['emri', 'cmimi_per_ore', 'cmimi_ditor', 'cmimi_mujor', 'aktiv'],
    columnLabels: ['Emri', 'Çmimi/Orë (€)', 'Çmimi Ditor (€)', 'Çmimi Mujor (€)', 'Aktiv'],
    fields: [
      { name: 'emri', label: 'Emri i tarifës', type: 'text', required: true },
      { name: 'cmimi_per_ore', label: 'Çmimi për orë (€)', type: 'number', required: true },
      { name: 'cmimi_ditor', label: 'Çmimi ditor (€)', type: 'number', required: false },
      { name: 'cmimi_javor', label: 'Çmimi javor (€)', type: 'number', required: false },
      { name: 'cmimi_mujor', label: 'Çmimi mujor (€)', type: 'number', required: false },
      { name: 'pershkrimi', label: 'Përshkrimi', type: 'textarea', required: false },
      { name: 'aktiv', label: 'Aktiv', type: 'select', required: true, options: [
        { value: 1, label: 'Po' },
        { value: 0, label: 'Jo' },
      ]},
    ]
  },
  barriers: {
    title: '🚧 Barrierat',
    endpoint: '/barriers',
    columns: ['emri', 'niveli_emri', 'tipi', 'statusi', 'ip_adresa'],
    columnLabels: ['Emri', 'Niveli', 'Tipi', 'Statusi', 'IP Adresa'],
    fields: [
      { name: 'emri', label: 'Emri i barrierës', type: 'text', required: true },
      { name: 'niveli_id', label: 'Niveli', type: 'select_dynamic', endpoint: '/levels', valueField: 'id', labelField: 'emri', required: true },
      { name: 'tipi', label: 'Tipi', type: 'select', required: true, options: [
        { value: 'hyrje', label: 'Hyrje' },
        { value: 'dalje', label: 'Dalje' },
        { value: 'te_dyja', label: 'Të dyja' },
      ]},
      { name: 'statusi', label: 'Statusi', type: 'select', required: true, options: [
        { value: 'hapur', label: 'Hapur' },
        { value: 'mbyllur', label: 'Mbyllur' },
        { value: 'defekt', label: 'Defekt' },
      ]},
      { name: 'ip_adresa', label: 'IP Adresa', type: 'text', required: false },
    ]
  },
  incidents: {
    title: '⚠️ Incidentet',
    endpoint: '/incidents',
    columns: ['pershkrimi', 'lokacioni', 'data_ngjarjes', 'raportuesi_emri', 'targa', 'statusi'],
    columnLabels: ['Përshkrimi', 'Lokacioni', 'Data', 'Raportuesi', 'Automjeti', 'Statusi'],
    fields: [
      { name: 'pershkrimi', label: 'Përshkrimi i incidentit', type: 'textarea', required: true },
      { name: 'lokacioni', label: 'Lokacioni', type: 'text', required: false },
      { name: 'data_ngjarjes', label: 'Data e Ngjarjes', type: 'datetime-local', required: true },
      { name: 'raportuesi_id', label: 'Raportuesi', type: 'select_dynamic', endpoint: '/users', valueField: 'id', labelField: 'emri', required: false },
      { name: 'automjeti_id', label: 'Automjeti (opsional)', type: 'select_dynamic', endpoint: '/vehicles', valueField: 'id', labelField: 'targa', required: false },
      { name: 'statusi', label: 'Statusi', type: 'select', required: true, options: [
        { value: 'hapur', label: 'Hapur' },
        { value: 'ne_process', label: 'Në Process' },
        { value: 'zgjidhur', label: 'Zgjidhur' },
        { value: 'mbyllur', label: 'Mbyllur' },
      ]},
      { name: 'foto', label: 'URL Fotografie', type: 'text', required: false },
    ]
  }
};

export default entityConfig;
