
const data = [
  {
    sys: { id: '1' },
    fields: {
      name: 'Бір кісілік эконом',
      slug: 'single-economy',
      type: 'single',
      price: 100,
      size: 200,
      capacity: 1,
      pets: false,
      breakfast: false,
      featured: false,
      description: 'Жайлы кереуеті, таза төсек-орны және демалысқа қажетті жабдықтары бар нөмір. Қонақтарға сапалы қызмет пен тыныш орта ұсынылады.',
      extras: [
        'Жұмсақ жастықтар мен ауа өткізетін төсек-орын',
        'Жұмсақ әрі үлкен сүлгілер',
        'pH деңгейі теңгерілген жуыну құралдары',
        'Тегін сусындар',
        'Қауіпсіздік қызметі',
        'Интернет',
        'Жайлы кереуеттер'
      ],
      images: [
        {
          fields: {
            file: {
              url: '/images/jpeg/details-4.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-2.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-3.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-4.jpeg'
            }
          }
        }
      ]
    }
  },
  {
    sys: { id: '2' },
    fields: {
      name: 'Бір кісілік қарапайым нөмір',
      slug: 'single-basic',
      type: 'single',
      price: 150,
      size: 250,
      capacity: 1,
      pets: false,
      breakfast: false,
      featured: false,
      description:
        'Street art edison bulb gluten-free, tofu try-hard lumbersexual brooklyn tattooed pickled chambray. Actually humblebrag next level, deep v art party wolf tofu direct trade readymade sustainable hell of banjo. Organic authentic subway tile cliche palo santo, street art XOXO dreamcatcher retro sriracha portland air plant kitsch stumptown. Austin small batch squid gastropub. Pabst pug tumblr gochujang offal retro cloud bread bushwick semiotics before they sold out sartorial literally mlkshk. Vaporware hashtag vice, sartorial before they sold out pok pok health goth trust fund cray.',
      extras: [
        'Жұмсақ жастықтар мен ауа өткізетін төсек-орын',
        'Жұмсақ әрі үлкен сүлгілер',
        'pH деңгейі теңгерілген жуыну құралдары',
        'Тегін сусындар',
        'Қауіпсіздік қызметі',
        'Интернет',
        'Жайлы кереуеттер'
      ],
      images: [
        {
          fields: {
            file: {
              url: '/images/jpeg/room-2.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-2.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-3.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-4.jpeg'
            }
          }
        }
      ]
    }
  },
  {
    sys: { id: '3' },
    fields: {
      name: 'Бір кісілік стандарт',
      slug: 'single-standard',
      type: 'single',
      price: 250,
      size: 300,
      capacity: 1,
      pets: true,
      breakfast: false,
      featured: false,
      description:
        'Street art edison bulb gluten-free, tofu try-hard lumbersexual brooklyn tattooed pickled chambray. Actually humblebrag next level, deep v art party wolf tofu direct trade readymade sustainable hell of banjo. Organic authentic subway tile cliche palo santo, street art XOXO dreamcatcher retro sriracha portland air plant kitsch stumptown. Austin small batch squid gastropub. Pabst pug tumblr gochujang offal retro cloud bread bushwick semiotics before they sold out sartorial literally mlkshk. Vaporware hashtag vice, sartorial before they sold out pok pok health goth trust fund cray.',
      extras: [
        'Жұмсақ жастықтар мен ауа өткізетін төсек-орын',
        'Жұмсақ әрі үлкен сүлгілер',
        'pH деңгейі теңгерілген жуыну құралдары',
        'Тегін сусындар',
        'Қауіпсіздік қызметі',
        'Интернет',
        'Жайлы кереуеттер'
      ],
      images: [
        {
          fields: {
            file: {
              url: '/images/jpeg/room-3.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-2.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-3.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-4.jpeg'
            }
          }
        }
      ]
    }
  },
  {
    sys: { id: '4' },
    fields: {
      name: 'Бір кісілік делюкс',
      slug: 'single-deluxe',
      type: 'single',
      price: 300,
      size: 400,
      capacity: 1,
      pets: true,
      breakfast: true,
      featured: false,
      description:
        'Street art edison bulb gluten-free, tofu try-hard lumbersexual brooklyn tattooed pickled chambray. Actually humblebrag next level, deep v art party wolf tofu direct trade readymade sustainable hell of banjo. Organic authentic subway tile cliche palo santo, street art XOXO dreamcatcher retro sriracha portland air plant kitsch stumptown. Austin small batch squid gastropub. Pabst pug tumblr gochujang offal retro cloud bread bushwick semiotics before they sold out sartorial literally mlkshk. Vaporware hashtag vice, sartorial before they sold out pok pok health goth trust fund cray.',
      extras: [
        'Жұмсақ жастықтар мен ауа өткізетін төсек-орын',
        'Жұмсақ әрі үлкен сүлгілер',
        'pH деңгейі теңгерілген жуыну құралдары',
        'Тегін сусындар',
        'Қауіпсіздік қызметі',
        'Интернет',
        'Жайлы кереуеттер'
      ],
      images: [
        {
          fields: {
            file: {
              url: '/images/jpeg/room-4.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-2.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-3.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-4.jpeg'
            }
          }
        }
      ]
    }
  },
  {
    sys: { id: '5' },
    fields: {
      name: 'Екі кісілік эконом',
      slug: 'double-economy',
      type: 'double',
      price: 200,
      size: 300,
      capacity: 2,
      pets: false,
      breakfast: false,
      featured: false,
      description:
        'Street art edison bulb gluten-free, tofu try-hard lumbersexual brooklyn tattooed pickled chambray. Actually humblebrag next level, deep v art party wolf tofu direct trade readymade sustainable hell of banjo. Organic authentic subway tile cliche palo santo, street art XOXO dreamcatcher retro sriracha portland air plant kitsch stumptown. Austin small batch squid gastropub. Pabst pug tumblr gochujang offal retro cloud bread bushwick semiotics before they sold out sartorial literally mlkshk. Vaporware hashtag vice, sartorial before they sold out pok pok health goth trust fund cray.',
      extras: [
        'Жұмсақ жастықтар мен ауа өткізетін төсек-орын',
        'Жұмсақ әрі үлкен сүлгілер',
        'pH деңгейі теңгерілген жуыну құралдары',
        'Тегін сусындар',
        'Қауіпсіздік қызметі',
        'Интернет',
        'Жайлы кереуеттер'
      ],
      images: [
        {
          fields: {
            file: {
              url: '/images/jpeg/room-5.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-2.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-3.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-4.jpeg'
            }
          }
        }
      ]
    }
  },
  {
    sys: { id: '6' },
    fields: {
      name: 'Екі кісілік қарапайым нөмір',
      slug: 'double-basic',
      type: 'double',
      price: 250,
      size: 350,
      capacity: 2,
      pets: false,
      breakfast: false,
      featured: false,
      description:
        'Street art edison bulb gluten-free, tofu try-hard lumbersexual brooklyn tattooed pickled chambray. Actually humblebrag next level, deep v art party wolf tofu direct trade readymade sustainable hell of banjo. Organic authentic subway tile cliche palo santo, street art XOXO dreamcatcher retro sriracha portland air plant kitsch stumptown. Austin small batch squid gastropub. Pabst pug tumblr gochujang offal retro cloud bread bushwick semiotics before they sold out sartorial literally mlkshk. Vaporware hashtag vice, sartorial before they sold out pok pok health goth trust fund cray.',
      extras: [
        'Жұмсақ жастықтар мен ауа өткізетін төсек-орын',
        'Жұмсақ әрі үлкен сүлгілер',
        'pH деңгейі теңгерілген жуыну құралдары',
        'Тегін сусындар',
        'Қауіпсіздік қызметі',
        'Интернет',
        'Жайлы кереуеттер'
      ],
      images: [
        {
          fields: {
            file: {
              url: '/images/jpeg/room-6.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-2.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-3.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-4.jpeg'
            }
          }
        }
      ]
    }
  },
  {
    sys: { id: '7' },
    fields: {
      name: 'Екі кісілік стандарт',
      slug: 'double-standard',
      type: 'double',
      price: 300,
      size: 400,
      capacity: 2,
      pets: true,
      breakfast: false,
      featured: false,
      description:
        'Street art edison bulb gluten-free, tofu try-hard lumbersexual brooklyn tattooed pickled chambray. Actually humblebrag next level, deep v art party wolf tofu direct trade readymade sustainable hell of banjo. Organic authentic subway tile cliche palo santo, street art XOXO dreamcatcher retro sriracha portland air plant kitsch stumptown. Austin small batch squid gastropub. Pabst pug tumblr gochujang offal retro cloud bread bushwick semiotics before they sold out sartorial literally mlkshk. Vaporware hashtag vice, sartorial before they sold out pok pok health goth trust fund cray.',
      extras: [
        'Жұмсақ жастықтар мен ауа өткізетін төсек-орын',
        'Жұмсақ әрі үлкен сүлгілер',
        'pH деңгейі теңгерілген жуыну құралдары',
        'Тегін сусындар',
        'Қауіпсіздік қызметі',
        'Интернет',
        'Жайлы кереуеттер'
      ],
      images: [
        {
          fields: {
            file: {
              url: '/images/jpeg/room-7.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-2.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-3.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-4.jpeg'
            }
          }
        }
      ]
    }
  },
  {
    sys: { id: '8' },
    fields: {
      name: 'Екі кісілік делюкс',
      slug: 'double-deluxe',
      type: 'double',
      price: 400,
      size: 500,
      capacity: 2,
      pets: true,
      breakfast: true,
      featured: true,
      description:
        'Street art edison bulb gluten-free, tofu try-hard lumbersexual brooklyn tattooed pickled chambray. Actually humblebrag next level, deep v art party wolf tofu direct trade readymade sustainable hell of banjo. Organic authentic subway tile cliche palo santo, street art XOXO dreamcatcher retro sriracha portland air plant kitsch stumptown. Austin small batch squid gastropub. Pabst pug tumblr gochujang offal retro cloud bread bushwick semiotics before they sold out sartorial literally mlkshk. Vaporware hashtag vice, sartorial before they sold out pok pok health goth trust fund cray.',
      extras: [
        'Жұмсақ жастықтар мен ауа өткізетін төсек-орын',
        'Жұмсақ әрі үлкен сүлгілер',
        'pH деңгейі теңгерілген жуыну құралдары',
        'Тегін сусындар',
        'Қауіпсіздік қызметі',
        'Интернет',
        'Жайлы кереуеттер'
      ],
      images: [
        {
          fields: {
            file: {
              url: '/images/jpeg/room-8.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-2.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-3.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-4.jpeg'
            }
          }
        }
      ]
    }
  },
  {
    sys: { id: '9' },
    fields: {
      name: 'Отбасылық эконом',
      slug: 'family-economy',
      type: 'family',
      price: 300,
      size: 500,
      capacity: 3,
      pets: false,
      breakfast: false,
      featured: false,
      description:
        'Street art edison bulb gluten-free, tofu try-hard lumbersexual brooklyn tattooed pickled chambray. Actually humblebrag next level, deep v art party wolf tofu direct trade readymade sustainable hell of banjo. Organic authentic subway tile cliche palo santo, street art XOXO dreamcatcher retro sriracha portland air plant kitsch stumptown. Austin small batch squid gastropub. Pabst pug tumblr gochujang offal retro cloud bread bushwick semiotics before they sold out sartorial literally mlkshk. Vaporware hashtag vice, sartorial before they sold out pok pok health goth trust fund cray.',
      extras: [
        'Жұмсақ жастықтар мен ауа өткізетін төсек-орын',
        'Жұмсақ әрі үлкен сүлгілер',
        'pH деңгейі теңгерілген жуыну құралдары',
        'Тегін сусындар',
        'Қауіпсіздік қызметі',
        'Интернет',
        'Жайлы кереуеттер'
      ],
      images: [
        {
          fields: {
            file: {
              url: '/images/jpeg/room-9.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-2.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-3.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-4.jpeg'
            }
          }
        }
      ]
    }
  },
  {
    sys: { id: '10' },
    fields: {
      name: 'Отбасылық қарапайым нөмір',
      slug: 'family-basic',
      type: 'family',
      price: 350,
      size: 550,
      capacity: 4,
      pets: false,
      breakfast: false,
      featured: false,
      description:
        'Street art edison bulb gluten-free, tofu try-hard lumbersexual brooklyn tattooed pickled chambray. Actually humblebrag next level, deep v art party wolf tofu direct trade readymade sustainable hell of banjo. Organic authentic subway tile cliche palo santo, street art XOXO dreamcatcher retro sriracha portland air plant kitsch stumptown. Austin small batch squid gastropub. Pabst pug tumblr gochujang offal retro cloud bread bushwick semiotics before they sold out sartorial literally mlkshk. Vaporware hashtag vice, sartorial before they sold out pok pok health goth trust fund cray.',
      extras: [
        'Жұмсақ жастықтар мен ауа өткізетін төсек-орын',
        'Жұмсақ әрі үлкен сүлгілер',
        'pH деңгейі теңгерілген жуыну құралдары',
        'Тегін сусындар',
        'Қауіпсіздік қызметі',
        'Интернет',
        'Жайлы кереуеттер'
      ],
      images: [
        {
          fields: {
            file: {
              url: '/images/jpeg/room-10.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-2.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-3.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-4.jpeg'
            }
          }
        }
      ]
    }
  },
  {
    sys: { id: '11' },
    fields: {
      name: 'Отбасылық стандарт',
      slug: 'family-standard',
      type: 'family',
      price: 400,
      size: 600,
      capacity: 5,
      pets: true,
      breakfast: false,
      featured: false,
      description:
        'Street art edison bulb gluten-free, tofu try-hard lumbersexual brooklyn tattooed pickled chambray. Actually humblebrag next level, deep v art party wolf tofu direct trade readymade sustainable hell of banjo. Organic authentic subway tile cliche palo santo, street art XOXO dreamcatcher retro sriracha portland air plant kitsch stumptown. Austin small batch squid gastropub. Pabst pug tumblr gochujang offal retro cloud bread bushwick semiotics before they sold out sartorial literally mlkshk. Vaporware hashtag vice, sartorial before they sold out pok pok health goth trust fund cray.',
      extras: [
        'Жұмсақ жастықтар мен ауа өткізетін төсек-орын',
        'Жұмсақ әрі үлкен сүлгілер',
        'pH деңгейі теңгерілген жуыну құралдары',
        'Тегін сусындар',
        'Қауіпсіздік қызметі',
        'Интернет',
        'Жайлы кереуеттер'
      ],
      images: [
        {
          fields: {
            file: {
              url: '/images/jpeg/room-11.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-2.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-3.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-4.jpeg'
            }
          }
        }
      ]
    }
  },
  {
    sys: { id: '12' },
    fields: {
      name: 'Отбасылық делюкс',
      slug: 'family-deluxe',
      type: 'family',
      price: 500,
      size: 700,
      capacity: 6,
      pets: true,
      breakfast: true,
      featured: true,
      description:
        'Street art edison bulb gluten-free, tofu try-hard lumbersexual brooklyn tattooed pickled chambray. Actually humblebrag next level, deep v art party wolf tofu direct trade readymade sustainable hell of banjo. Organic authentic subway tile cliche palo santo, street art XOXO dreamcatcher retro sriracha portland air plant kitsch stumptown. Austin small batch squid gastropub. Pabst pug tumblr gochujang offal retro cloud bread bushwick semiotics before they sold out sartorial literally mlkshk. Vaporware hashtag vice, sartorial before they sold out pok pok health goth trust fund cray.',
      extras: [
        'Жұмсақ жастықтар мен ауа өткізетін төсек-орын',
        'Жұмсақ әрі үлкен сүлгілер',
        'pH деңгейі теңгерілген жуыну құралдары',
        'Тегін сусындар',
        'Қауіпсіздік қызметі',
        'Интернет',
        'Жайлы кереуеттер'
      ],
      images: [
        {
          fields: {
            file: {
              url: '/images/jpeg/room-12.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-2.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-3.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-4.jpeg'
            }
          }
        }
      ]
    }
  },
  {
    sys: { id: '13' },
    fields: {
      name: 'presidential',
      slug: 'presidential-room',
      type: 'presidential',
      price: 600,
      size: 1000,
      capacity: 10,
      pets: true,
      breakfast: true,
      featured: true,
      description:
        'Street art edison bulb gluten-free, tofu try-hard lumbersexual brooklyn tattooed pickled chambray. Actually humblebrag next level, deep v art party wolf tofu direct trade readymade sustainable hell of banjo. Organic authentic subway tile cliche palo santo, street art XOXO dreamcatcher retro sriracha portland air plant kitsch stumptown. Austin small batch squid gastropub. Pabst pug tumblr gochujang offal retro cloud bread bushwick semiotics before they sold out sartorial literally mlkshk. Vaporware hashtag vice, sartorial before they sold out pok pok health goth trust fund cray.',
      extras: [
        'Жұмсақ жастықтар мен ауа өткізетін төсек-орын',
        'Жұмсақ әрі үлкен сүлгілер',
        'pH деңгейі теңгерілген жуыну құралдары',
        'Тегін сусындар',
        'Қауіпсіздік қызметі',
        'Интернет',
        'Жайлы кереуеттер'
      ],
      images: [
        {
          fields: {
            file: {
              url: '/images/jpeg/details-1.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-2.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-3.jpeg'
            }
          }
        },
        {
          fields: {
            file: {
              url: '/images/jpeg/details-4.jpeg'
            }
          }
        }
      ]
    }
  }
];

export default data;
