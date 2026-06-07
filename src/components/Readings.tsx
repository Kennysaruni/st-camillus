import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLiturgicalTheme, getLiturgicalSeason } from '../context/LiturgicalContext';
import { GlassCard } from './GlassCard';
import { Calendar, BookOpen, Quote, HelpCircle, ArrowLeft, ArrowRight, Heart, Globe } from 'lucide-react';

interface ScriptureReading {
  citation: string;
  title: string;
  text: string;
  isHtml?: boolean;
}

interface DailyReadings {
  dateStr: string;
  seasonName: string;
  liturgicalDay: string;
  firstReading: ScriptureReading;
  psalm: ScriptureReading;
  secondReading?: ScriptureReading; // Optional (usually Sundays)
  gospel: ScriptureReading;
  reflection: {
    title: string;
    text: string;
  };
}

// Format Date to YYYY-MM-DD for key lookup
const formatDateKey = (date: Date): string => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

// Strip HTML tags from a string (useful for clean citations)
const stripHtml = (html: string): string => {
  if (!html) return '';
  return html.replace(/<[^>]*>/g, '').trim();
};

// Clean reading text by removing copyright and subscription footers
const cleanReadingHtml = (html: string): string => {
  if (!html) return '';
  let cleaned = html;
  
  // Look for common markers
  const markers = [
    '<br />Copyright', 
    'Copyright ©', 
    '<br />To receive the Gospel', 
    'subscribe here',
    'To receive the Gospel'
  ];
  
  for (const marker of markers) {
    const idx = cleaned.indexOf(marker);
    if (idx !== -1) {
      cleaned = cleaned.substring(0, idx);
    }
  }
  
  // Clean trailing breaks and whitespace
  cleaned = cleaned.trim();
  while (cleaned.endsWith('<br />') || cleaned.endsWith('<br>') || cleaned.endsWith('<br/>')) {
    cleaned = cleaned.replace(/(?:<br\s*\/?>)+$/, '').trim();
  }
  
  return cleaned;
};

// Database of specific readings around June 2026
const READINGS_DB: Record<string, DailyReadings> = {
  '2026-06-04': {
    dateStr: 'Thursday, June 4, 2026',
    seasonName: 'Ordinary Time (Week 9)',
    liturgicalDay: 'Thursday of the Ninth Week in Ordinary Time',
    firstReading: {
      citation: '2 Tim 2:8-15',
      title: 'First Reading',
      text: 'Beloved: Remember Jesus Christ, raised from the dead, a descendant of David: such is my Gospel, for which I am suffering, even to the point of chains, like a criminal. But the word of God is not chained. Therefore, I bear with everything for the sake of those who are chosen, so that they too may obtain the salvation that is in Christ Jesus, together with eternal glory. This saying is trustworthy: If we have died with him we shall also live with him; if we persevere we shall also reign with him; if we deny him he will deny us; if we are unfaithful he remains faithful, for he cannot deny himself.\n\nKeep reminding people of these things. Charge them before God to stop disputing about words. This serves no useful purpose since it ruins those who listen. Be eager to present yourself as acceptable to God, a workman who causes no shame, imparting the word of truth without deviation.'
    },
    psalm: {
      citation: 'Ps 25:4-5ab, 8-9, 10 and 14',
      title: 'Responsorial Psalm',
      text: 'R. Teach me your paths, O Lord.\n\nYour ways, O LORD, make known to me;\nteach me your paths,\nGuide me in your truth and teach me,\nfor you are God my savior.\n\nR. Teach me your paths, O Lord.\n\nGood and upright is the LORD;\nthus he shows sinners the way.\nHe guides the humble to justice,\nhe teaches the humble his way.\n\nR. Teach me your paths, O Lord.\n\nAll the paths of the LORD are kindness and constancy\ntoward those who keep his covenant and his decrees.\nThe friendship of the LORD is with those who fear him,\nand his covenant, for their instruction.\n\nR. Teach me your paths, O Lord.'
    },
    gospel: {
      citation: 'Mk 12:28-34',
      title: 'Gospel',
      text: 'One of the scribes came to Jesus and asked him, "Which is the first of all the commandments?" Jesus replied, "The first is this: Hear, O Israel! The Lord our God is Lord alone! You shall love the Lord your God with all your heart, with all your soul, with all your mind, and with all your strength. The second is this: You shall love your neighbor as yourself. There is no other commandment greater than these."\n\nThe scribe said to him, "Well said, teacher. You are right in saying, He is One and there is no other than he. And to love him with all your heart, with all your understanding, with all your strength, and to love your neighbor as yourself is worth more than all burnt offerings and sacrifices." And when Jesus saw that he answered with understanding, he said to him, "You are not far from the Kingdom of God." And no one dared to ask him any more questions.'
    },
    reflection: {
      title: 'The Core of Christian Discipleship',
      text: 'Jesus brings all the complex liturgical laws of the Old Covenant down to two relational imperatives: love God, and love your neighbor. In the spirit of St. Camillus, these two commands are one. When we serve the sick, the lonely, or the unloved, we are directly loving Christ. True worship is not found in empty words but in compassionate service.'
    }
  },
  '2026-06-05': {
    dateStr: 'Friday, June 5, 2026',
    seasonName: 'Ordinary Time (Week 9)',
    liturgicalDay: 'Memorial of Saint Boniface, Bishop and Martyr',
    firstReading: {
      citation: '2 Tim 3:10-17',
      title: 'First Reading',
      text: 'Beloved: You have followed my teaching, way of life, purpose, faith, patience, love, endurance, persecutions, and sufferings, such as happened to me in Antioch, Iconium, and Lystra, persecutions that I endured. Yet from all these things the Lord delivered me. In fact, all who want to live religiously in Christ Jesus will be persecuted. But wicked people and charlatans will go from bad to worse, deceivers and deceived. But you, remain faithful to what you have learned and believed, because you know from whom you learned it, and that from infancy you have known the sacred Scriptures, which are capable of giving you wisdom for salvation through faith in Christ Jesus.\n\nAll Scripture is inspired by God and is useful for teaching, for refutation, for correction, and for training in righteousness, so that one who belongs to God may be competent, equipped for every good work.'
    },
    psalm: {
      citation: 'Ps 119:157, 160, 161, 165, 166, 168',
      title: 'Responsorial Psalm',
      text: 'R. O Lord, great peace have they who love your law.\n\nMany are my persecutors and my foes;\nyet I deviate not from your decrees.\n\nR. O Lord, great peace have they who love your law.\n\nSource of all truth is your word;\nevery one of your just decrees is everlasting.\n\nR. O Lord, great peace have they who law your law.\n\nPrinces persecute me without cause;\nbut my heart stands in awe of your word.\n\nR. O Lord, great peace have they who love your law.\n\nThose who love your law have great peace,\nand for them there is no stumbling block.\n\nR. O Lord, great peace have they who love your law.\n\nI wait for your salvation, O LORD,\nand your commandments I fulfill.\nI keep your precepts and your decrees,\nfor all my ways are before you.\n\nR. O Lord, great peace have they who love your law.'
    },
    gospel: {
      citation: 'Mk 12:35-37',
      title: 'Gospel',
      text: 'As Jesus was teaching in the temple area he said, "How do the scribes claim that the Christ is the son of David? David himself, inspired by the Holy Spirit, said:\nThe Lord said to my Lord,\n\'Sit at my right hand\nuntil I place your enemies under your feet.\'\nDavid himself calls him \'Lord\'; so how is he his son?" The great crowd heard this with delight.'
    },
    reflection: {
      title: 'Competent for Every Good Work',
      text: 'Paul reminds Timothy that the Scriptures are "inspired by God and useful." They equip us for action. When we read the Gospels, we are not studying ancient literature; we are being formed to act. Today, let the Word of God challenge you to take some concrete action of love in your family or Jumuiya.'
    }
  },
  '2026-06-06': {
    dateStr: 'Saturday, June 6, 2026',
    seasonName: 'Ordinary Time (Week 9)',
    liturgicalDay: 'Saturday of the Ninth Week in Ordinary Time',
    firstReading: {
      citation: '2 Tim 4:1-8',
      title: 'First Reading',
      text: 'Beloved: I charge you in the presence of God and of Christ Jesus, who will judge the living and the dead, and by his appearing and his kingly power: proclaim the word; be persistent whether it is convenient or inconvenient; convince, reprimand, encourage through all patience and teaching. For the time will come when people will not tolerate sound doctrine but, following their own desires and insatiable curiosity, will accumulate teachers and will stop listening to the truth and will be diverted to myths. But you, be self-possessed in all circumstances; put up with hardship; perform the work of an evangelist; fulfill your ministry.\n\nFor I am already being poured out like a libation, and the time of my departure is at hand. I have competed well; I have finished the race; I have kept the faith. From now on the crown of righteousness awaits me, which the Lord, the just judge, will award to me on that day, and not only to me, but to all who have longed for his appearing.'
    },
    psalm: {
      citation: 'Ps 71:8-9, 14-15ab, 16-17, 22',
      title: 'Responsorial Psalm',
      text: 'R. I will sing of your salvation, O Lord.\n\nMy mouth shall be filled with your praise,\nwith your glory day by day.\nCast me not off in my old age;\nas my strength fails, forsake me not.\n\nR. I will sing of your salvation, O Lord.\n\nBut I will always hope\nand praise you ever more and more.\nMy mouth shall declare your justice,\nday by day your salvation.\n\nR. I will sing of your salvation, O Lord.\n\nI will treat of the mighty works of the Lord GOD;\nI will declare your justice, yours alone.\nO God, you have taught me from my youth,\nand till now I declare your wondrous deeds.\n\nR. I will sing of your salvation, O Lord.\n\nSo will I give you thanks with music on the lyre\nfor your faithfulness, O my God;\nI will sing your praises with the harp,\nO Holy One of Israel.\n\nR. I will sing of your salvation, O Lord.'
    },
    gospel: {
      citation: 'Mk 12:38-44',
      title: 'Gospel',
      text: 'In the course of his teaching Jesus said to the crowds, "Beware of the scribes, who like to go around in long robes and accept greetings in the marketplaces, seats of honor in synagogues, and places of honor at banquets. They devour the houses of widows and, as a pretext, recite lengthy prayers. They will receive a very severe condemnation."\n\nHe sat down opposite the treasury and observed how the crowd put money into the treasury. Many rich people put in large sums. A poor widow also came and put in two small coins worth a few cents. Calling his disciples to himself, he said to them, "Amen, I say to you, this poor widow put in more than all the other contributors to the treasury. For they have all contributed from their surplus wealth, but she, from her poverty, has contributed all she had, her whole livelihood."'
    },
    reflection: {
      title: 'The Widow\'s Mite and Sincere Giving',
      text: 'Jesus contrasts the performative piety of the scribes with the silent, sacrificial devotion of the poor widow. She gave her entire livelihood. In our outstation journey, our church structures are built on the "widow\'s mite"—the silent sacrifices of families who treat their regular stewardship as a spiritual commitment, not a subscription.'
    }
  },
  '2026-06-07': {
    dateStr: 'Sunday, June 7, 2026',
    seasonName: 'Solemnity of the Most Holy Trinity',
    liturgicalDay: 'Solemnity of the Most Holy Trinity (Cycle B)',
    firstReading: {
      citation: 'Ex 34:4b-6, 8-9',
      title: 'First Reading',
      text: 'Early in the morning Moses went up Mount Sinai as the LORD had commanded him, taking along the two stone tablets. Having come down in a cloud, the LORD stood with Moses there and proclaimed his name, "LORD." Thus the LORD passed before him and cried out, "The LORD, the LORD, a merciful and gracious God, slow to anger and rich in kindness and fidelity." Moses at once bowed down to the ground in worship. Then he said, "If I find favor with you, Lord, please, Lord, come along in our company. This is indeed a stiff-necked people; yet pardon our wickedness and sins, and receive us as your own."'
    },
    psalm: {
      citation: 'Daniel 3:52, 53, 54, 55, 56',
      title: 'Responsorial Psalm',
      text: 'R. Glory and praise forever!\n\n"Blessed are you, O Lord, the God of our fathers,\npraiseworthy and exalted above all forever;\nAnd blessed is your holy and glorious name,\npraiseworthy and highly exalted above all for all ages."\n\nR. Glory and praise forever!\n\n"Blessed are you in the temple of your holy glory,\npraiseworthy and glorious above all forever."\n\nR. Glory and praise forever!\n\n"Blessed are you on the throne of your kingdom,\npraiseworthy and exalted above all forever."\n\nR. Glory and praise forever!\n\n"Blessed are you who look into the depths from your throne upon the cherubim,\npraiseworthy and exalted above all forever."\n\nR. Glory and praise forever!\n\n"Blessed are you in the firmament of heaven,\npraiseworthy and glorious forever."\n\nR. Glory and praise forever!'
    },
    secondReading: {
      citation: '2 Cor 13:11-13',
      title: 'Second Reading',
      text: 'Brothers and sisters, rejoice. Mend your ways, encourage one another, agree with one another, live in peace, and the God of love and peace will be with you. Greet one another with a holy kiss. All the holy ones greet you.\n\nThe grace of the Lord Jesus Christ and the love of God and the fellowship of the Holy Spirit be with all of you.'
    },
    gospel: {
      citation: 'Jn 3:16-18',
      title: 'Gospel',
      text: 'God so loved the world that he gave his only Son, so that everyone who believes in him might not perish but might have eternal life. For God did not send his Son into the world to condemn the world, but that the world might be saved through him. Whoever believes in him will not be condemned, but whoever does not believe has already been condemned, because he has not believed in the name of the only Son of God.'
    },
    reflection: {
      title: 'The Communion of Love',
      text: 'The Trinity is not a puzzle to solve but a communion of love to live out. God is a family of Father, Son, and Holy Spirit. When we support one another in our Small Christian Communities (Jumuiyas) and welcome visitors in our outstation, we reflect this divine communion. Let us live in peace so the God of love will dwell in Ruiru.'
    }
  }
};

// Fallback season-based templates
const FALLBACK_READINGS: Record<string, DailyReadings> = {
  'ORDINARY_TIME': {
    dateStr: 'Ordinary Time Reading',
    seasonName: 'Ordinary Time',
    liturgicalDay: 'Weekday in Ordinary Time',
    firstReading: {
      citation: 'Heb 10:19-25',
      title: 'First Reading',
      text: 'Brothers and sisters, since through the blood of Jesus we have confidence of entry into the sanctuary by the new and living path he opened for us through the veil, that is, his flesh, and since we have "a great priest over the house of God," let us approach with a sincere heart and in absolute trust, with our hearts sprinkled clean from an evil conscience and our bodies washed in pure water. Let us hold unswervingly to our confession of hope, for the one who made the promise is trustworthy. We must consider how to rouse one another to love and good works. We should not stay away from our assembly, as is the custom of some, but encourage one another, and this all the more as you see the day drawing near.'
    },
    psalm: {
      citation: 'Ps 24:1-2, 3-4ab, 5-6',
      title: 'Responsorial Psalm',
      text: 'R. Lord, this is the people that longs to see your face.\n\nThe LORD\'s are the earth and its fullness;\nthe world and those who dwell in it.\nFor he founded it upon the seas\nand established it upon the rivers.\n\nR. Lord, this is the people that longs to see your face.\n\nWho can ascend the mountain of the LORD?\nor who may stand in his holy place?\nHe whose hands are sinless, whose heart is clean,\nwho desires not what is vain.\n\nR. Lord, this is the people that longs to see your face.'
    },
    gospel: {
      citation: 'Mk 4:21-25',
      title: 'Gospel',
      text: 'Jesus said to the crowd, "Is a lamp brought in to be placed under a bushel basket or under a bed, and not to be placed on a lampstand? For there is nothing hidden except to be made visible; nothing is secret except to come to light. Anyone who has ears to hear ought to hear." He also told them, "Take care what you hear. The measure with which you measure will be measured out to you, and still more will be given to you. To the one who has, more will be given; from the one who has not, even what he has will be taken away."'
    },
    reflection: {
      title: 'Rousing One Another to Good Works',
      text: 'Ordinary Time is the season of steady growth. The letter to the Hebrews charges us "to rouse one another to love and good works" and "not stay away from our assembly." Let us stay actively engaged in our Sunday Eucharist and weekly Small Christian Communities (Jumuiyas) to build a robust family of faith.'
    }
  },
  'LENT_ADVENT': {
    dateStr: 'Advent & Lent Reading',
    seasonName: 'Lent / Advent Season',
    liturgicalDay: 'Day in the Season of Preparation',
    firstReading: {
      citation: 'Isa 58:1-9a',
      title: 'First Reading',
      text: 'Thus says the Lord GOD: Cry out full-throated and unsparingly; lift up your voice like a trumpet blast; Tell my people their wickedness, and the house of Jacob their sins. They seek me day by day, and desire to know my ways, Like a nation that has done what is just and not abandoned the law of their God... "Why do we fast, and you do not see it? Afflict ourselves, and you take no note of it?" Lo, on your fast day you carry out your own pursuits, and drive all your laborers. Lo, you fast only for quarreling and fighting as to strike with wicked fist. Would that today you might fast so as to make your voice heard on high!\n\nIs this the manner of fasting I wish, of keeping a day of self-affliction? Bowing one\'s head like a reed, and lying in sackcloth and ashes? Do you call this a fast, a day acceptable to the LORD? Is this not, rather, the fast that I choose: releasing those bound unjustly, untying the thongs of the yoke; Setting free the oppressed, breaking every yoke; Sharing your bread with the hungry, sheltering the oppressed and the homeless; Clothing the naked when you see them, and not turning your back on your own. Then your light shall break forth like the dawn, and your wound shall quickly be healed; Your vindication shall go before you, and the glory of the LORD shall be your rear guard. Then you shall call, and the LORD will answer, you shall cry for help, and he will say: Here I am!'
    },
    psalm: {
      citation: 'Ps 51:3-4, 5-6ab, 18-19',
      title: 'Responsorial Psalm',
      text: 'R. A heart contrite and humbled, O God, you will not spurn.\n\nHave mercy on me, O God, in your goodness;\nin the greatness of your compassion wipe out my offense.\nThoroughly wash me from my guilt\nand of my sin cleanse me.\n\nR. A heart contrite and humbled, O God, you will not spurn.\n\nFor I acknowledge my offense,\nand my sin is before me always:\n"Against you only have I sinned,\nand done what is evil in your sight."\n\nR. A heart contrite and humbled, O God, you will not spurn.\n\nFor you are not pleased with sacrifices; should I offer a burnt offering, you would not accept it.\nMy sacrifice, O God, is a contrite spirit;\na heart contrite and humbled, O God, you will not spurn.\n\nR. A heart contrite and humbled, O God, you will not spurn.'
    },
    gospel: {
      citation: 'Mt 9:14-15',
      title: 'Gospel',
      text: 'The disciples of John approached Jesus and said, "Why do we and the Pharisees fast much, but your disciples do not fast?" Jesus answered them, "Can the wedding guests mourn as long as the bridegroom is with them? The days will come when the bridegroom is taken away from them, and then they will fast."'
    },
    reflection: {
      title: 'The Fast That Pleases God',
      text: 'Isaiah proclaims that the fast God desires is not mere physical self-affliction, but social justice: untying yokes, sharing bread with the hungry, and sheltering the homeless. This is the heart of the works of mercy and the Social Welfare Program at St. Camillus—taking practical care of our sick and afflicted brethren.'
    }
  },
  'EASTER_CHRISTMAS': {
    dateStr: 'Easter & Christmas Reading',
    seasonName: 'Easter / Christmas Season',
    liturgicalDay: 'Day in the Festal Liturgical Season',
    firstReading: {
      citation: 'Acts 4:32-35',
      title: 'First Reading',
      text: 'The community of believers was of one heart and mind, and no one claimed that any of his possessions was his own, but they had everything in common. With great power the Apostles bore witness to the resurrection of the Lord Jesus, and great favor was accorded them all. There was no needy person among them, for many who owned property or houses would sell them, bring the proceeds of the sale, and put them at the feet of the Apostles, and they were distributed to each according to need.'
    },
    psalm: {
      citation: 'Ps 118:2-4, 13-15, 22-24',
      title: 'Responsorial Psalm',
      text: 'R. Give thanks to the Lord for he is good, his love is everlasting.\n\nLet the house of Israel say,\n"His mercy endures forever."\nLet the house of Aaron say,\n"His mercy endures forever."\nLet those who fear the LORD say,\n"His mercy endures forever."\n\nR. Give thanks to the Lord for he is good, his love is everlasting.\n\nI was hard pressed and was falling,\nbut the LORD helped me.\nMy strength and my courage is the LORD,\nand he has been my savior.\nThe joyful shout of victory\nin the tents of the just.\n\nR. Give thanks to the Lord for he is good, his love is everlasting.\n\nThe stone which the builders rejected\nhas become the cornerstone.\nBy the LORD has this been done;\nit is wonderful in our eyes.\nThis is the day the LORD has made;\nlet us rejoice and be glad in it.\n\nR. Give thanks to the Lord for he is good, his love is everlasting.'
    },
    gospel: {
      citation: 'Jn 20:19-23',
      title: 'Gospel',
      text: 'On the evening of that first day of the week, when the doors were locked, where the disciples were, for fear of the Jews, Jesus came and stood in their midst and said to them, "Peace be with you." When he had said this, he showed them his hands and his side. The disciples rejoiced when they saw the Lord. Jesus said to them again, "Peace be with you. As the Father has sent me, so I send you." And when he had said this, he breathed on them and said to them, "Receive the Holy Spirit. Whose sins you forgive are forgiven them, and whose sins you retain are retained."'
    },
    reflection: {
      title: 'One Heart and Mind',
      text: 'The early Church bore witness to the Resurrection not only by preaching, but by their radical sharing and communion. "There was no needy person among them." Festal seasons invite us to celebrate Christ\'s victory by renewing our bonds of charity, ensuring that the poor and lonely in our Karuguru neighborhood experience the real warmth of our risen Lord.'
    }
  },
  'FEAST_DAYS': {
    dateStr: 'Feast Day Reading',
    seasonName: 'Feast Day / Solemnity',
    liturgicalDay: 'Feast Day of St. Camillus de Lellis, Patron Saint',
    firstReading: {
      citation: 'Sirach 2:1-11',
      title: 'First Reading',
      text: 'My child, when you come to serve the Lord, prepare yourself for trials. Be sincere of heart and steadfast, and do not be impetuous in time of adversity. Cling to him, do not leave him, that you may prosper in your last days. Accept whatever befalls you, and in times of humiliation be patient. For in fire gold is tested, and the chosen in the crucible of humiliation. Trust in him, and he will help you; make your ways straight, and hope in him. You who fear the Lord, wait for his mercy; do not stray, or you may fall. You who fear the Lord, trust in him, and your reward will not be lost. You who fear the Lord, hope for good things, for lasting joy and mercy. Consider the generations of old and see: has anyone trusted in the Lord and been disappointed? Or has anyone persevered in his fear and been forsaken? Or has anyone called upon him and been ignored? For compassionate and merciful is the Lord; he forgives sins and saves in time of affliction.'
    },
    psalm: {
      citation: 'Ps 37:3-4, 18-19, 27-28, 39-40',
      title: 'Responsorial Psalm',
      text: 'R. Commit your way to the Lord, and trust in Him.\n\nTrust in the LORD and do good;\ndwell in the land and feed on faithfulness.\nDelight yourself in the LORD,\nand he will give you the desires of your heart.\n\nR. Commit your way to the Lord, and trust in Him.\n\nThe LORD knows the days of the upright,\nand their heritage shall last forever.\nThey shall not be ashamed in evil times,\nand in days of famine they shall be satisfied.\n\nR. Commit your way to the Lord, and trust in Him.\n\nDepart from evil and do good,\nand you shall dwell forever.\nFor the LORD loves justice,\nand will not forsake his godly ones.\n\nR. Commit your way to the Lord, and trust in Him.'
    },
    gospel: {
      citation: 'Mt 25:31-46',
      title: 'Gospel',
      text: 'Jesus said to his disciples: "When the Son of Man comes in his glory, and all the angels with him, he will sit upon his glorious throne, and all the nations will be assembled before him. And he will separate them one from another, as a shepherd separates the sheep from the goats. He will place the sheep on his right and the goats on his left. Then the King will say to those on his right, \'Come, you who are blessed by my Father. Inherit the kingdom prepared for you from the foundation of the world. For I was hungry and you gave me food, I was thirsty and you gave me drink, a stranger and you welcomed me, naked and you clothed me, ill and you cared for me, in prison and you visited me.\' Then the righteous will answer him and say, \'Lord, when did we see you hungry...\' And the King will say to them in reply, \'Amen, I say to you, whatever you did for one of these least brothers of mine, you did for me.\''
    },
    reflection: {
      title: 'Seeing Christ in the Ill and Suffering',
      text: 'Our Patron Saint St. Camillus de Lellis chose Matthew 25 as the anchor of the Camillian Order. He called his brothers to see Christ crucified in every patient. Today, as we celebrate our patron, let us pray for the grace to serve without counting the cost and to see the face of Jesus in those who are ill, vulnerable, or forgotten.'
    }
  }
};

export const Readings: React.FC = () => {
  const { colors } = useLiturgicalTheme();
  
  // Local date state
  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date());
  const [activeReadingTab, setActiveReadingTab] = useState<'first' | 'second' | 'psalm' | 'gospel'>('first');
  const [liveReadings, setLiveReadings] = useState<DailyReadings | null>(null);
  const [isLoadingLive, setIsLoadingLive] = useState<boolean>(false);
  
  // Language and translation states
  const [language, setLanguage] = useState<'en' | 'sw'>('en');
  const [translatedCache, setTranslatedCache] = useState<Record<string, { title: string; citation: string; text: string }>>({});
  const [isTranslating, setIsTranslating] = useState<boolean>(false);

  // Format date input value (YYYY-MM-DD)
  const dateInputValue = formatDateKey(selectedDate);

  // Handle Date picker changes
  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value) {
      const parts = e.target.value.split('-');
      // Avoid timezone offsets converting date
      const newDate = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
      setSelectedDate(newDate);
      setActiveReadingTab('first');
      setLanguage('en');
    }
  };

  // Navigating days
  const stepDay = (days: number) => {
    const next = new Date(selectedDate);
    next.setDate(selectedDate.getDate() + days);
    setSelectedDate(next);
    setActiveReadingTab('first');
    setLanguage('en');
  };

  // Calculate Liturgical details
  const dateKey = formatDateKey(selectedDate);
  const calculatedSeason = getLiturgicalSeason(selectedDate);

  useEffect(() => {
    let active = true;
    
    const fetchLiveReadings = async () => {
      // API only supports date within 30 days
      const diffTime = Math.abs(selectedDate.getTime() - new Date().getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays > 30) {
        if (active) {
          setLiveReadings(null);
          setIsLoadingLive(false);
        }
        return;
      }

      setIsLoadingLive(true);
      const formattedDate = dateKey.replace(/-/g, ''); // YYYYMMDD
      
      try {
        const urlLiturgy = `https://feed.evangelizo.org/v2/reader.php?date=${formattedDate}&lang=AM&type=liturgic_t`;
        const urlTitleFR = `https://feed.evangelizo.org/v2/reader.php?date=${formattedDate}&lang=AM&type=reading_lt&content=FR`;
        const urlFirstReading = `https://feed.evangelizo.org/v2/reader.php?date=${formattedDate}&lang=AM&type=reading&content=FR`;
        const urlTitlePS = `https://feed.evangelizo.org/v2/reader.php?date=${formattedDate}&lang=AM&type=reading_lt&content=PS`;
        const urlPsalm = `https://feed.evangelizo.org/v2/reader.php?date=${formattedDate}&lang=AM&type=reading&content=PS`;
        const urlTitleSR = `https://feed.evangelizo.org/v2/reader.php?date=${formattedDate}&lang=AM&type=reading_lt&content=SR`;
        const urlSecondReading = `https://feed.evangelizo.org/v2/reader.php?date=${formattedDate}&lang=AM&type=reading&content=SR`;
        const urlTitleGSP = `https://feed.evangelizo.org/v2/reader.php?date=${formattedDate}&lang=AM&type=reading_lt&content=GSP`;
        const urlGospel = `https://feed.evangelizo.org/v2/reader.php?date=${formattedDate}&lang=AM&type=reading&content=GSP`;

        const [
          resLiturgy,
          resTitleFR, resFR,
          resTitlePS, resPS,
          resTitleSR, resSR,
          resTitleGSP, resGSP
        ] = await Promise.all([
          fetch(urlLiturgy).then(r => r.text()),
          fetch(urlTitleFR).then(r => r.text()),
          fetch(urlFirstReading).then(r => r.text()),
          fetch(urlTitlePS).then(r => r.text()),
          fetch(urlPsalm).then(r => r.text()),
          fetch(urlTitleSR).then(r => r.text()),
          fetch(urlSecondReading).then(r => r.text()),
          fetch(urlTitleGSP).then(r => r.text()),
          fetch(urlGospel).then(r => r.text())
        ]);

        if (!active) return;

        const isError = (text: string) => text.includes('Error : wrong') || text.trim() === '';
        
        if (isError(resFR) || isError(resGSP)) {
          throw new Error('Invalid readings returned from feed');
        }

        const parsedLiturgy = resLiturgy.trim();
        const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const dateFormattedStr = selectedDate.toLocaleDateString('en-US', options);
        
        let seasonLabel = 'Ordinary Time';
        if (calculatedSeason === 'LENT_ADVENT') seasonLabel = 'Lent / Advent Season';
        else if (calculatedSeason === 'EASTER_CHRISTMAS') seasonLabel = 'Easter / Christmas Season';
        else if (calculatedSeason === 'FEAST_DAYS') seasonLabel = 'Feast / Solemnity';

        const localReflection = READINGS_DB[dateKey]?.reflection;
        const reflection = localReflection || {
          title: 'Reflecting on the Word',
          text: 'Let the Word of God fill your heart today. Meditate on the teachings of Christ and carry His peace into your community.'
        };

        const readingsObj: DailyReadings = {
          dateStr: dateFormattedStr,
          seasonName: seasonLabel,
          liturgicalDay: parsedLiturgy || `${selectedDate.toLocaleDateString('en-US', { weekday: 'long' })} of the Liturgical Year`,
          firstReading: {
            citation: stripHtml(resTitleFR),
            title: 'First Reading',
            text: cleanReadingHtml(resFR),
            isHtml: true
          },
          psalm: {
            citation: stripHtml(resTitlePS),
            title: 'Responsorial Psalm',
            text: cleanReadingHtml(resPS),
            isHtml: true
          },
          gospel: {
            citation: stripHtml(resTitleGSP),
            title: 'Gospel',
            text: cleanReadingHtml(resGSP),
            isHtml: true
          },
          reflection
        };

        if (resTitleSR && !isError(resTitleSR) && resSR && !isError(resSR)) {
          readingsObj.secondReading = {
            citation: stripHtml(resTitleSR),
            title: 'Second Reading',
            text: cleanReadingHtml(resSR),
            isHtml: true
          };
        }

        setLiveReadings(readingsObj);
      } catch (err) {
        console.error('Failed to fetch live daily readings:', err);
        if (active) {
          setLiveReadings(null);
        }
      } finally {
        if (active) {
          setIsLoadingLive(false);
        }
      }
    };

    fetchLiveReadings();
    
    return () => {
      active = false;
    };
  }, [selectedDate, dateKey, calculatedSeason]);

  // Retrieve readings (API lookup, DB lookup, or fallback to season templates)
  let dayReadings = liveReadings || READINGS_DB[dateKey];

  // Reset translation language if active tab changes
  useEffect(() => {
    setLanguage('en');
  }, [activeReadingTab]);

  const translateToSwahili = async (text: string, citation: string, tab: string) => {
    const cacheKey = `${dateKey}_${tab}`;
    if (translatedCache[cacheKey]) {
      setLanguage('sw');
      return;
    }

    setIsTranslating(true);
    try {
      // Split scripture by line breaks to translate paragraph-by-paragraph to avoid API query length limits
      const paragraphs = text.split(/(?:<br\s*\/?>)+/i);
      
      const translatedParagraphs = await Promise.all(
        paragraphs.map(async (p) => {
          const trimmed = p.trim();
          if (!trimmed) return '';
          
          // Decode html entities in API request to get better translation results
          const rawText = trimmed
            .replace(/&quot;/g, '"')
            .replace(/&amp;/g, '&')
            .replace(/&#8217;/g, "'")
            .replace(/&#8211;/g, "–");
          
          const response = await fetch(
            `https://api.mymemory.translated.net/get?q=${encodeURIComponent(rawText)}&langpair=en|sw`
          );
          const data = await response.json();
          return data.responseData?.translatedText || trimmed;
        })
      );

      // Translate the citation title
      const citationRes = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(citation.replace(/<[^>]*>/g, ''))}&langpair=en|sw`
      );
      const citationData = await citationRes.json();
      const translatedCitation = citationData.responseData?.translatedText || citation;

      // Translate Liturgical Titles
      let tabTitle = 'Somo';
      if (tab === 'first') tabTitle = 'Somo la Kwanza';
      else if (tab === 'second') tabTitle = 'Somo la Pili';
      else if (tab === 'psalm') tabTitle = 'Zaburi ya Kuitikizana';
      else if (tab === 'gospel') tabTitle = 'Injili ya Leo';

      setTranslatedCache((prev) => ({
        ...prev,
        [cacheKey]: {
          title: tabTitle,
          citation: translatedCitation,
          text: translatedParagraphs.join('<br /><br />')
        }
      }));
      setLanguage('sw');
    } catch (err) {
      console.error('Failed to translate reading:', err);
      alert('Imeshindwa kutafsiri kwa Kiswahili. Tafadhali jaribu tena baadaye.');
    } finally {
      setIsTranslating(false);
    }
  };

  const toggleLanguage = () => {
    if (language === 'sw') {
      setLanguage('en');
    } else {
      let srcReading = dayReadings.firstReading;
      if (activeReadingTab === 'second') srcReading = dayReadings.secondReading || dayReadings.firstReading;
      else if (activeReadingTab === 'psalm') srcReading = dayReadings.psalm;
      else if (activeReadingTab === 'gospel') srcReading = dayReadings.gospel;
      
      translateToSwahili(srcReading.text, srcReading.citation, activeReadingTab);
    }
  };
  if (!dayReadings) {
    const defaultSeasonReadings = FALLBACK_READINGS[calculatedSeason] || FALLBACK_READINGS['ORDINARY_TIME'];
    
    // Format a beautiful date string for user
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateFormattedStr = selectedDate.toLocaleDateString('en-US', options);

    // Create dynamic data based on fallback template
    let seasonLabel = 'Ordinary Time';
    if (calculatedSeason === 'LENT_ADVENT') seasonLabel = 'Lent / Advent Season';
    else if (calculatedSeason === 'EASTER_CHRISTMAS') seasonLabel = 'Easter / Christmas Season';
    else if (calculatedSeason === 'FEAST_DAYS') seasonLabel = 'Feast / Solemnity';

    dayReadings = {
      ...defaultSeasonReadings,
      dateStr: dateFormattedStr,
      seasonName: seasonLabel,
      liturgicalDay: `${selectedDate.toLocaleDateString('en-US', { weekday: 'long' })} of the Liturgical Year`
    };
  }

  // Get active reading content based on selected tab and language
  const getDisplayReading = () => {
    const cacheKey = `${dateKey}_${activeReadingTab}`;
    if (language === 'sw' && translatedCache[cacheKey]) {
      return {
        title: translatedCache[cacheKey].title,
        citation: translatedCache[cacheKey].citation,
        text: translatedCache[cacheKey].text,
        isHtml: true
      };
    }

    switch (activeReadingTab) {
      case 'first':
        return dayReadings.firstReading;
      case 'second':
        return dayReadings.secondReading || dayReadings.firstReading;
      case 'psalm':
        return dayReadings.psalm;
      case 'gospel':
        return dayReadings.gospel;
      default:
        return dayReadings.firstReading;
    }
  };

  const currentReading = getDisplayReading();

  // Liturgical color labels
  const getLiturgicalColorInfo = () => {
    switch (calculatedSeason) {
      case 'ORDINARY_TIME':
        return { name: 'Green', hex: '#1E5E2F', desc: 'Symbol of hope, growth, and weekly life' };
      case 'LENT_ADVENT':
        return { name: 'Violet', hex: '#5A1A8F', desc: 'Symbol of penance, preparation, and waiting' };
      case 'EASTER_CHRISTMAS':
        return { name: 'White & Gold', hex: '#B88E10', desc: 'Symbol of light, joy, purity, and resurrection' };
      case 'FEAST_DAYS':
        return { name: 'Red', hex: '#B71C1C', desc: 'Symbol of fire, charity, blood, and martyrdom' };
      default:
        return { name: 'Green', hex: '#1E5E2F', desc: 'Ordinary Time' };
    }
  };

  const litColor = getLiturgicalColorInfo();

  return (
    <section className="py-16 px-6 max-w-5xl mx-auto bg-white min-h-screen">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 border-b border-slate-200 pb-10">
        <div>
          <div className="flex items-center gap-3 mb-3 text-slate-500 font-bold uppercase tracking-wider text-xs md:text-sm">
            <BookOpen className="w-5 h-5" style={{ color: colors.primary }} /> Sacred Liturgy
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-800">
            Daily Readings
          </h1>
          <p className="text-slate-500 text-sm md:text-base mt-2 font-medium">
            Feed on the Word of God daily, aligned with the universal Catholic liturgical calendar.
          </p>
        </div>

        {/* Date Selector Navigation */}
        <div className="flex items-center gap-3 shrink-0 bg-slate-50 border border-slate-200 p-2.5 rounded-lg">
          <button 
            onClick={() => stepDay(-1)} 
            className="p-1.5 hover:bg-slate-200/60 rounded-md text-slate-600 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          
          <div className="relative flex items-center gap-2">
            <Calendar className="w-4 h-4 text-slate-400 absolute left-2 pointer-events-none" />
            <input 
              type="date" 
              value={dateInputValue} 
              onChange={handleDateChange}
              className="pl-8 pr-2 py-1 bg-white border border-slate-200 rounded text-xs font-bold text-slate-700 focus:outline-none focus:border-slate-400 cursor-pointer"
            />
          </div>

          <button 
            onClick={() => stepDay(1)} 
            className="p-1.5 hover:bg-slate-200/60 rounded-md text-slate-600 transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Liturgical State Card */}
      <div className="grid md:grid-cols-12 gap-8 items-stretch mb-12">
        <div className="md:col-span-8 p-6 bg-slate-50 border border-slate-200/60 rounded-lg flex flex-col justify-between shadow-sm">
          <div>
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Liturgical Calendar Day</span>
            <h3 className="text-lg md:text-xl font-bold text-slate-800 mb-2 leading-tight">
              {dayReadings.liturgicalDay}
            </h3>
            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
              Season: <span className="font-bold" style={{ color: colors.primary }}>{dayReadings.seasonName}</span>
            </p>
          </div>
          
          <div className="pt-4 border-t border-slate-200/60 mt-4 flex justify-between items-center text-[10px] text-slate-400 font-bold uppercase tracking-wider">
            <span>St. Camillus Karuguru</span>
            <span>{dayReadings.dateStr}</span>
          </div>
        </div>

        <div className="md:col-span-4 p-6 bg-white border border-slate-200/60 rounded-lg shadow-sm flex flex-col justify-between">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-6 h-6 rounded-full border border-slate-200 flex items-center justify-center shrink-0" style={{ backgroundColor: litColor.hex }} />
            <div>
              <span className="text-[9px] text-slate-400 font-bold uppercase block">Liturgical Color</span>
              <h4 className="font-bold text-sm text-slate-800 uppercase tracking-wide">{litColor.name}</h4>
            </div>
          </div>
          
          <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">
            {litColor.desc}. The colors of our website automatically update to match this vestment color.
          </p>
        </div>
      </div>

      {/* Readings Interface */}
      <div className="grid lg:grid-cols-12 gap-8 items-start mb-16">
        
        {/* Scripture Content */}
        <div className="lg:col-span-8">
          
          {/* Tabs */}
          <div className="flex border-b border-slate-200 mb-6 bg-slate-50/50 p-1 rounded-lg border">
            <button
              onClick={() => setActiveReadingTab('first')}
              className={`flex-1 py-2 text-center text-xs font-bold uppercase tracking-wider rounded-md transition-all cursor-pointer ${
                activeReadingTab === 'first' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              1st Reading
            </button>
            
            {dayReadings.secondReading && (
              <button
                onClick={() => setActiveReadingTab('second')}
                className={`flex-1 py-2 text-center text-xs font-bold uppercase tracking-wider rounded-md transition-all cursor-pointer ${
                  activeReadingTab === 'second' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                2nd Reading
              </button>
            )}

            <button
              onClick={() => setActiveReadingTab('psalm')}
              className={`flex-1 py-2 text-center text-xs font-bold uppercase tracking-wider rounded-md transition-all cursor-pointer ${
                activeReadingTab === 'psalm' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Psalm
            </button>

            <button
              onClick={() => setActiveReadingTab('gospel')}
              className={`flex-1 py-2 text-center text-xs font-bold uppercase tracking-wider rounded-md transition-all cursor-pointer ${
                activeReadingTab === 'gospel' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Gospel
            </button>
          </div>

          {/* Reading Display */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeReadingTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <GlassCard className="p-8 border-slate-200 bg-white shadow-md">
                <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4 flex-wrap gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-500 uppercase tracking-widest">
                      {currentReading.title}
                    </span>
                    <button
                      onClick={toggleLanguage}
                      disabled={isTranslating || isLoadingLive}
                      className={`text-[10px] font-bold px-2.5 py-1 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-slate-800 transition-colors flex items-center gap-1 cursor-pointer select-none ${
                        (isTranslating || isLoadingLive) ? 'opacity-50 cursor-not-allowed' : ''
                      }`}
                    >
                      <Globe className="w-3.5 h-3.5" />
                      {isTranslating ? 'Inatafsiri...' : language === 'sw' ? 'Translate to English' : 'Tafsiri kwa Kiswahili'}
                    </button>
                  </div>
                  <span className="text-sm font-bold font-serif" style={{ color: colors.primary }}>
                    {currentReading.citation}
                  </span>
                </div>
                
                {/* Scrollable text container */}
                <div className="text-slate-700 leading-relaxed text-sm md:text-base font-medium space-y-4 max-h-[450px] overflow-y-auto pr-3">
                  {isLoadingLive || isTranslating ? (
                    <div className="space-y-4 animate-pulse py-2">
                      <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                      <div className="h-4 bg-slate-200 rounded w-5/6"></div>
                      <div className="h-4 bg-slate-200 rounded w-2/3"></div>
                      <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                      <div className="h-4 bg-slate-200 rounded w-4/5"></div>
                    </div>
                  ) : currentReading.isHtml ? (
                    <div 
                      className="space-y-4 readings-html-content"
                      dangerouslySetInnerHTML={{ __html: currentReading.text }} 
                    />
                  ) : (
                    <div className="whitespace-pre-line">
                      {currentReading.text}
                    </div>
                  )}
                </div>
              </GlassCard>
            </motion.div>
          </AnimatePresence>

        </div>

        {/* Daily Reflection Sidebar */}
        <div className="lg:col-span-4">
          <GlassCard className="p-6 md:p-8 border-slate-200 bg-slate-50/50 shadow-sm relative overflow-hidden h-full flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full translate-x-8 -translate-y-8" />
            <div className="relative">
              <div className="w-9 h-9 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600 mb-6 shrink-0">
                <Quote className="w-5 h-5" />
              </div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-2">Homily Reflection</p>
              <h4 className="font-serif font-bold text-lg text-slate-800 mb-4 leading-snug">
                {dayReadings.reflection.title}
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed font-semibold italic">
                "{dayReadings.reflection.text}"
              </p>
            </div>
            
            <div className="pt-6 border-t border-slate-200 mt-6 flex items-center gap-2">
              <Heart className="w-3.5 h-3.5 text-red-500" />
              <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">St. Camillus Welfare &amp; Liturgy</span>
            </div>
          </GlassCard>
        </div>

      </div>

    </section>
  );
};
