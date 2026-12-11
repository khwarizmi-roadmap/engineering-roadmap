
const SKILLS_DATA = {};

function addSkill(id, title, department, level, time,
    summary, prerequisites, topics, resources,
    reference, application, example, exercise, solution, review) {

    SKILLS_DATA[id] = {
        id: id,
        title: title,
        department: department,
        level: level,
        estimatedTime: time,
        summary: summary,
        prerequisites: prerequisites,
        topics: topics,
        resources: resources.map(r => ({
            label: r[0],
            url: r[1]
        })),
        reference: {
            label: reference[0],
            url: reference[1]
        },
        application: application,
        example: example,
        exercise: exercise,
        solution: solution,
        review: review
    };
}

const ICE = "Information and Communications Engineering";
const MECHA = "Mechatronics Engineering";
const BIOMED = "Biomedical Engineering";
const BIOCHEM = "Biochemical Engineering";
const AUTO = "Automated Manufacturing Engineering";


// ==========================================
// 1. INFORMATION AND COMMUNICATIONS
// ==========================================

addSkill(
    "programming-basics",
    "Programming Basics",
    ICE, "Beginner", "3 - 4 weeks",

    "Learn programming fundamentals, problem solving, variables, loops, arrays and functions using C++.",

    [],

    [
        "Introduction to programming and algorithms",
        "Variables, data types and operators",
        "Conditional statements",
        "For, while and do-while loops",
        "Arrays and strings",
        "Functions and debugging"
    ],

    [
        ["Harvard CS50x", "https://cs50.harvard.edu/x/"],
        ["Programiz C++ Tutorial", "https://www.programiz.com/cpp-programming"],
        ["W3Schools C++", "https://www.w3schools.com/cpp/"],
        ["Online C++ Compiler", "https://www.programiz.com/cpp-programming/online-compiler/"],
        ["HackerRank Practice", "https://www.hackerrank.com/domains/cpp"]
    ],

    ["Learn C++ - Free Online Textbook", "https://www.learncpp.com/"],

    "Programming is used in network simulation, communication systems and processing sensor readings.",

    "Calculate the average of 10, 20 and 30. Average = (10 + 20 + 30) / 3 = 20.",

    "Write a C++ program that calculates the sum of integers from 1 to 5 using a loop.",

    "int sum = 0; for(int i = 1; i <= 5; i++) sum += i; The result is 15.",

    [
        ["What is a variable?", "A named storage location used to hold a value."],
        ["What is the difference between while and do-while?", "While checks the condition first. Do-while executes the body at least once."],
        ["Why do we use functions?", "To organize and reuse code."]
    ]
);


addSkill(
    "html-css",
    "HTML & CSS",
    ICE, "Beginner", "2 - 3 weeks",

    "Learn to build structured, accessible and responsive websites using HTML and CSS.",

    [],

    [
        "HTML elements and semantic structure",
        "Forms and input elements",
        "CSS selectors and specificity",
        "CSS box model",
        "Flexbox and Grid",
        "Responsive web design"
    ],

    [
        ["MDN Web Development", "https://developer.mozilla.org/en-US/docs/Learn_web_development"],
        ["Google Learn CSS", "https://web.dev/learn/css/"],
        ["W3Schools HTML", "https://www.w3schools.com/html/"],
        ["Flexbox Froggy Practice", "https://flexboxfroggy.com/"]
    ],

    ["MDN CSS Reference", "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference"],

    "Building engineering dashboards, network monitoring interfaces and educational websites.",

    "An element has a width of 200px and padding of 10px on each side. With content-box sizing and no border, its total width is 220px.",

    "Create a responsive layout containing two columns on desktop and one column on mobile.",

    "Use CSS Grid with grid-template-columns: 1fr 1fr; and a media query that changes it to 1fr.",

    [
        ["What is HTML?", "A markup language used to structure web content."],
        ["What is CSS?", "A language used to control presentation and layout."],
        ["What is responsive design?", "Design that adapts to different screen sizes."]
    ]
);


addSkill(
    "networking-basics",
    "Networking Basics",
    ICE, "Beginner", "3 - 4 weeks",

    "Understand computer networks, communication protocols, IP addressing and subnetting.",

    ["programming-basics"],

    [
        "LAN, WAN and network topologies",
        "OSI and TCP/IP models",
        "IPv4 and IPv6 addressing",
        "Subnet masks and subnetting",
        "DNS, DHCP, HTTP and ARP",
        "Switches and routers"
    ],

    [
        ["Cisco Networking Academy", "https://www.netacad.com/"],
        ["Cloudflare Networking", "https://www.cloudflare.com/learning/network-layer/what-is-computer-networking/"],
        ["Wireshark Documentation", "https://www.wireshark.org/docs/"]
    ],

    ["Computer Networking - Open Textbook", "https://intronetworks.cs.luc.edu/"],

    "Understanding how computers, mobile devices and communication networks exchange data.",

    "An IPv4 /24 subnet contains 2^8 = 256 addresses, normally 254 usable host addresses.",

    "Calculate the number of usable host addresses in a /26 subnet.",

    "Host bits = 32 - 26 = 6. Usable hosts = 2^6 - 2 = 62.",

    [
        ["What does DNS do?", "It resolves domain names to records such as IP addresses."],
        ["What is a router?", "A device that forwards packets between networks."],
        ["What is DHCP?", "A protocol that automatically provides network configuration."]
    ]
);


addSkill(
    "ccna",
    "CCNA",
    ICE, "Intermediate", "6 - 8 weeks",

    "Study enterprise networking, routing, switching, VLANs and network management.",

    ["networking-basics"],

    [
        "Switching fundamentals",
        "VLANs and trunking",
        "Static and dynamic routing",
        "OSPF fundamentals",
        "ACL and NAT concepts",
        "Network troubleshooting"
    ],

    [
        ["Cisco CCNA", "https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccna/index.html"],
        ["Cisco Networking Academy", "https://www.netacad.com/"],
        ["Cisco Packet Tracer", "https://www.netacad.com/cisco-packet-tracer"]
    ],

    ["Computer Networking Reference", "https://intronetworks.cs.luc.edu/"],

    "Designing and analyzing simulated university and enterprise networks.",

    "Two VLANs on one switch create separate broadcast domains. Communication between them requires Layer 3 routing.",

    "Draw a simulated network containing two VLANs with three computers in each VLAN.",

    "Place the computers in separate VLANs and represent a router or Layer 3 switch between the VLANs.",

    [
        ["What is a VLAN?", "A logical separation of a switched network."],
        ["What is OSPF?", "A link-state routing protocol."],
        ["What is NAT?", "Network Address Translation."]
    ]
);


addSkill(
    "wireless-communication",
    "Wireless Communication",
    ICE, "Intermediate", "4 - 6 weeks",

    "Study wireless signal transmission, modulation, propagation and mobile communication fundamentals.",

    ["networking-basics"],

    [
        "Electromagnetic waves",
        "Frequency and wavelength",
        "ASK, FSK, PSK and QAM",
        "Noise and interference",
        "Wireless propagation",
        "Wi-Fi and cellular networks"
    ],

    [
        ["MIT OpenCourseWare", "https://ocw.mit.edu/"],
        ["Wireless Communication Textbook", "https://web.stanford.edu/~dntse/wireless_book.html"]
    ],

    ["Fundamentals of Wireless Communication", "https://web.stanford.edu/~dntse/wireless_book.html"],

    "Understanding mobile networks, wireless coverage and communication system performance.",

    "At 300 MHz, wavelength = c / f = 300000000 / 300000000 = 1 meter.",

    "Calculate the wavelength of a 2.4 GHz signal in free space.",

    "Wavelength = 3 x 10^8 / 2.4 x 10^9 = 0.125 m = 12.5 cm.",

    [
        ["What is modulation?", "Changing a carrier signal to represent information."],
        ["What is interference?", "Unwanted signals that affect communication."],
        ["What is bandwidth?", "The range of frequencies occupied or available."]
    ]
);


addSkill(
    "iot",
    "Internet of Things (IoT)",
    ICE, "Advanced", "5 - 6 weeks",

    "Understand connected devices, sensor data, communication protocols and smart monitoring systems.",

    ["programming-basics", "networking-basics", "wireless-communication"],

    [
        "IoT architecture",
        "Sensors and microcontrollers",
        "MQTT and HTTP protocols",
        "Data collection and visualization",
        "Edge and cloud computing",
        "IoT privacy and security"
    ],

    [
        ["Arduino Documentation", "https://docs.arduino.cc/"],
        ["MQTT Documentation", "https://mqtt.org/"],
        ["Wokwi Online Simulator", "https://wokwi.com/"]
    ],

    ["Eclipse Mosquitto Documentation", "https://mosquitto.org/documentation/"],

    "Creating simulated smart monitoring systems and environmental dashboards.",

    "A virtual sensor reports every 10 seconds. It produces 60 / 10 = 6 readings per minute.",

    "Calculate the number of readings collected in one hour when a sensor reports every 15 seconds.",

    "3600 / 15 = 240 readings.",

    [
        ["What is IoT?", "A network of connected physical devices that exchange data."],
        ["What is MQTT?", "A lightweight publish-subscribe messaging protocol."],
        ["What is edge computing?", "Processing data near its source."]
    ]
);


// ==========================================
// 2. MECHATRONICS ENGINEERING
// ==========================================

addSkill(
    "mecha-engineering-mechanics",
    "Engineering Mechanics Basics",
    MECHA, "Beginner", "3 - 4 weeks",

    "Study forces, moments, equilibrium, motion and mechanical energy.",

    [],

    [
        "Force vectors",
        "Free-body diagrams",
        "Moments and equilibrium",
        "Kinematics and dynamics",
        "Work and energy"
    ],

    [
        ["Engineering Statics", "https://engineeringstatics.org/"],
        ["MIT Physics Courses", "https://ocw.mit.edu/"]
    ],

    ["University Physics Volume 1 - OpenStax", "https://openstax.org/details/books/university-physics-volume-1"],

    "Analyzing forces and motion in mechanical system models.",

    "A perpendicular force of 10 N acts at a distance of 0.2 m. Moment = 10 x 0.2 = 2 N.m.",

    "Calculate the moment of a perpendicular force of 15 N acting at 0.4 m.",

    "Moment = 15 x 0.4 = 6 N.m.",

    [
        ["What is equilibrium?", "A condition where net force and net moment are zero."],
        ["What is a free-body diagram?", "A diagram showing external forces acting on an isolated body."]
    ]
);


addSkill(
    "mecha-electrical-circuits",
    "Electrical Circuits Basics",
    MECHA, "Beginner", "3 - 4 weeks",

    "Understand electrical circuit laws, passive components and circuit analysis.",

    [],

    [
        "Voltage, current and resistance",
        "Ohm's law",
        "Kirchhoff's laws",
        "Series and parallel circuits",
        "Capacitors and inductors",
        "AC circuit fundamentals"
    ],

    [
        ["All About Circuits", "https://www.allaboutcircuits.com/textbook/"],
        ["Falstad Circuit Simulator", "https://www.falstad.com/circuit/"]
    ],

    ["University Physics Volume 2 - OpenStax", "https://openstax.org/details/books/university-physics-volume-2"],

    "Analyzing simulated electronic circuits used in mechatronic systems.",

    "For an ideal 6 V source and 3 ohm resistor, I = V/R = 2 A.",

    "Calculate the current in a simulated circuit containing a 12 V source and a 6 ohm resistor.",

    "I = 12 / 6 = 2 A.",

    [
        ["What is Ohm's law?", "V = IR."],
        ["What is KCL?", "The total current entering a node equals the total current leaving it."],
        ["What is KVL?", "The algebraic sum of voltages around a closed loop is zero."]
    ]
);


addSkill(
    "mecha-programming",
    "Programming for Engineers",
    MECHA, "Beginner", "3 - 4 weeks",

    "Learn programming techniques for engineering calculations, data analysis and simulation.",

    [],

    [
        "Variables and control flow",
        "Functions and arrays",
        "Numerical calculations",
        "Data visualization",
        "Debugging and testing"
    ],

    [
        ["Python Official Tutorial", "https://docs.python.org/3/tutorial/"],
        ["MATLAB Onramp", "https://matlabacademy.mathworks.com/"],
        ["NumPy Learning Resources", "https://numpy.org/learn/"]
    ],

    ["Learn C++ Textbook", "https://www.learncpp.com/"],

    "Processing simulated motion and measurement data.",

    "Three speed readings are 2, 4 and 6 m/s. Their mean is 4 m/s.",

    "Write a program that converts five distance values from centimeters to meters.",

    "Use a loop to divide each distance value by 100.",

    [
        ["Why use arrays?", "To store and process multiple related values."],
        ["What is debugging?", "Finding and correcting errors in a program."]
    ]
);


addSkill(
    "mecha-sensors-actuators",
    "Sensors & Actuators",
    MECHA, "Intermediate", "4 - 5 weeks",

    "Understand how sensors represent physical quantities and how actuators produce motion.",

    ["mecha-electrical-circuits", "mecha-programming"],

    [
        "Temperature and position sensors",
        "Sensor sensitivity and accuracy",
        "Analog and digital signals",
        "Actuator types",
        "Signal conditioning",
        "Virtual sensor simulation"
    ],

    [
        ["Arduino Documentation", "https://docs.arduino.cc/"],
        ["Adafruit Learning System", "https://learn.adafruit.com/"],
        ["Wokwi Simulator", "https://wokwi.com/"]
    ],

    ["SparkFun Educational Tutorials", "https://learn.sparkfun.com/tutorials"],

    "Interpreting sensor measurements in simulated automated systems.",

    "A linear sensor maps 0-100 units to 0-5 V. A reading of 2.5 V represents 50 units.",

    "Find the represented value when the simulated sensor output is 1 V.",

    "Value = (1 / 5) x 100 = 20 units.",

    [
        ["What is a sensor?", "A device that detects a physical quantity."],
        ["What is an actuator?", "A device that converts energy into physical action."],
        ["What is ADC?", "Analog-to-digital conversion."]
    ]
);


addSkill(
    "mecha-control-systems",
    "Control Systems",
    MECHA, "Intermediate", "5 - 6 weeks",

    "Study mathematical models, feedback, stability and control system responses.",

    ["mecha-engineering-mechanics", "mecha-electrical-circuits"],

    [
        "Open-loop and closed-loop systems",
        "Transfer functions",
        "Feedback principles",
        "Step response",
        "System stability",
        "PID controller concepts"
    ],

    [
        ["Control Tutorials for MATLAB", "https://ctms.engin.umich.edu/"],
        ["MathWorks Learning Courses", "https://matlabacademy.mathworks.com/"]
    ],

    ["Feedback Systems - Free Textbook", "https://fbsbook.org/"],

    "Understanding feedback in simulated mechanical and automatic control systems.",

    "A system has a desired output of 100 units and measured output of 85 units. Error = 100 - 85 = 15 units.",

    "Calculate the error when the desired value is 50 and measured value is 43.",

    "Error = 50 - 43 = 7 units.",

    [
        ["What is feedback?", "Using measured output information to influence system behavior."],
        ["What is a transfer function?", "The ratio of output to input in the Laplace domain under zero initial conditions."],
        ["What does PID stand for?", "Proportional, Integral and Derivative."]
    ]
);


addSkill(
    "mecha-robotics",
    "Robotics Fundamentals",
    MECHA, "Advanced", "6 - 8 weeks",

    "Learn robot geometry, coordinate systems, kinematics and virtual motion simulation.",

    ["mecha-sensors-actuators", "mecha-control-systems", "mecha-programming"],

    [
        "Robot classifications",
        "Coordinate frames",
        "Degrees of freedom",
        "Forward and inverse kinematics",
        "Virtual trajectory analysis",
        "Robot simulation"
    ],

    [
        ["Modern Robotics Course", "https://modernrobotics.northwestern.edu/"],
        ["ROS Documentation", "https://docs.ros.org/"],
        ["Webots Robot Simulator", "https://cyberbotics.com/"]
    ],

    ["Modern Robotics Textbook", "https://modernrobotics.northwestern.edu/"],

    "Modeling and analyzing robot motion in virtual engineering environments.",

    "An ideal planar robot arm has links of lengths 2 and 3 units. Its maximum reach is 5 units.",

    "Find the maximum theoretical reach of a planar arm with links of 4 and 6 units.",

    "Maximum reach = 4 + 6 = 10 units.",

    [
        ["What is forward kinematics?", "Finding robot pose from joint coordinates."],
        ["What is a degree of freedom?", "An independent variable describing possible motion."]
    ]
);


// ==========================================
// 3. BIOMEDICAL ENGINEERING
// ==========================================

addSkill(
    "biomed-anatomy-physiology",
    "Human Anatomy & Physiology",
    BIOMED, "Beginner", "4 - 5 weeks",

    "Understand human organ systems and physiological processes relevant to biomedical engineering.",

    [],

    [
        "Cell structure",
        "Cardiovascular system",
        "Nervous system",
        "Respiratory system",
        "Musculoskeletal system",
        "Physiological signals"
    ],

    [
        ["Khan Academy Biology", "https://www.khanacademy.org/science/biology"],
        ["MedlinePlus", "https://medlineplus.gov/"]
    ],

    ["Anatomy and Physiology 2e - OpenStax", "https://openstax.org/details/books/anatomy-and-physiology-2e"],

    "Understanding the biological systems that medical instruments monitor.",

    "The cardiovascular system contains pulmonary and systemic circulation.",

    "Describe the path of blood from the right ventricle to the left atrium.",

    "Right ventricle, pulmonary arteries, lungs, pulmonary veins, left atrium.",

    [
        ["What is homeostasis?", "Regulation of stable internal conditions."],
        ["What is physiology?", "The study of how living organisms and their parts function."]
    ]
);


addSkill(
    "biomed-medical-terminology",
    "Medical Terminology",
    BIOMED, "Beginner", "2 weeks",

    "Learn standard medical terms, anatomical directions and common technical vocabulary.",

    [],

    [
        "Medical roots",
        "Prefixes and suffixes",
        "Anatomical directions",
        "Medical abbreviations",
        "Diagnostic terminology"
    ],

    [
        ["MedlinePlus Medical Encyclopedia", "https://medlineplus.gov/encyclopedia.html"],
        ["MedlinePlus Medical Words", "https://medlineplus.gov/medicalwords.html"]
    ],

    ["Medical Dictionary - NCI", "https://www.cancer.gov/publications/dictionaries/cancer-terms"],

    "Reading medical device descriptions and communicating with healthcare professionals.",

    "Bradycardia contains a prefix meaning slow and a root referring to the heart.",

    "Identify the meaning of the prefix tachy-.",

    "Tachy- means fast or rapid.",

    [
        ["What is a prefix?", "A word part added at the beginning."],
        ["What is a suffix?", "A word part added at the end."],
        ["What does cardio refer to?", "The heart."]
    ]
);


addSkill(
    "biomed-electronics",
    "Electronics Fundamentals",
    BIOMED, "Beginner", "3 - 4 weeks",

    "Study electronic components, amplifiers, filters and signal processing fundamentals.",

    [],

    [
        "Diodes and transistors",
        "Operational amplifiers",
        "Voltage gain",
        "Analog filters",
        "ADC and DAC",
        "Electrical safety concepts"
    ],

    [
        ["All About Circuits", "https://www.allaboutcircuits.com/textbook/"],
        ["TI Precision Labs", "https://www.ti.com/training/precision-labs.html"],
        ["Falstad Simulator", "https://www.falstad.com/circuit/"]
    ],

    ["University Physics Volume 2", "https://openstax.org/details/books/university-physics-volume-2"],

    "Analyzing simulated amplifier and filtering circuits used in biomedical engineering.",

    "An ideal amplifier with gain 10 receives a 0.1 V input. Output = 10 x 0.1 = 1 V.",

    "Find the output voltage of an ideal amplifier with gain 5 and input 0.2 V.",

    "Output = 5 x 0.2 = 1 V.",

    [
        ["What is voltage gain?", "Output voltage divided by input voltage."],
        ["What is a low-pass filter?", "A filter that passes lower frequencies and attenuates higher frequencies."]
    ]
);


addSkill(
    "biomed-instrumentation",
    "Biomedical Instrumentation",
    BIOMED, "Intermediate", "5 - 6 weeks",

    "Understand the principles of biomedical measurement, instrumentation and physiological signal acquisition.",

    ["biomed-anatomy-physiology", "biomed-electronics"],

    [
        "Measurement principles",
        "ECG, EEG and EMG concepts",
        "Sensor characteristics",
        "Measurement noise",
        "Calibration principles",
        "Medical device safety concepts"
    ],

    [
        ["PhysioNet Educational Resources", "https://physionet.org/"],
        ["NIBIB Science Education", "https://www.nibib.nih.gov/science-education"]
    ],

    ["MIT OpenCourseWare", "https://ocw.mit.edu/"],

    "Analyzing synthetic physiological measurements and understanding medical instrument behavior.",

    "A simulated sensor has sensitivity 2 mV per unit. At 5 units its output is 10 mV.",

    "Find the simulated sensor output at 7 units.",

    "Output = 2 x 7 = 14 mV.",

    [
        ["What is calibration?", "Comparing instrument readings with a known reference."],
        ["What is ECG?", "A recording of the electrical activity of the heart."],
        ["What is measurement noise?", "Unwanted variations affecting a measured signal."]
    ]
);


addSkill(
    "biomed-signal-processing",
    "Biomedical Signal Processing",
    BIOMED, "Intermediate", "5 - 6 weeks",

    "Study sampling, filtering and frequency analysis of biomedical signals.",

    ["biomed-instrumentation"],

    [
        "Continuous and discrete signals",
        "Sampling theorem",
        "Aliasing",
        "Digital filters",
        "Fourier analysis",
        "Feature extraction"
    ],

    [
        ["SciPy Signal Processing", "https://docs.scipy.org/doc/scipy/reference/signal.html"],
        ["PhysioNet", "https://physionet.org/"],
        ["MATLAB Learning Resources", "https://matlabacademy.mathworks.com/"]
    ],

    ["The Scientist and Engineer's Guide to DSP", "https://www.dspguide.com/"],

    "Analyzing synthetic biomedical signals and understanding digital filtering.",

    "A signal sampled at 200 samples per second for 2 seconds contains 400 samples.",

    "Find the number of samples collected over 3 seconds at a sampling frequency of 250 Hz.",

    "N = 250 x 3 = 750 samples.",

    [
        ["What is aliasing?", "Different frequencies becoming indistinguishable after sampling."],
        ["What is sampling frequency?", "The number of samples collected per second."],
        ["What is Fourier analysis?", "Representing a signal in terms of frequency components."]
    ]
);


addSkill(
    "biomed-medical-imaging",
    "Medical Imaging Systems",
    BIOMED, "Advanced", "6 weeks",

    "Understand the physical principles and image quality characteristics of medical imaging technologies.",

    ["biomed-signal-processing"],

    [
        "X-ray imaging principles",
        "Computed tomography",
        "Ultrasound principles",
        "Magnetic resonance imaging",
        "Image resolution and contrast",
        "Image artifacts"
    ],

    [
        ["NIBIB Science Education", "https://www.nibib.nih.gov/science-education"],
        ["Radiopaedia", "https://radiopaedia.org/"]
    ],

    ["IAEA Medical Physics Resources", "https://www.iaea.org/resources"],

    "Understanding medical image formation, resolution and contrast.",

    "A digital image with dimensions 256 x 256 contains 65,536 pixels.",

    "Calculate the number of pixels in a 512 x 512 image.",

    "512 x 512 = 262,144 pixels.",

    [
        ["What does MRI stand for?", "Magnetic Resonance Imaging."],
        ["What is image contrast?", "The difference in intensity between image regions."],
        ["Does MRI use ionizing radiation?", "No. MRI uses magnetic fields and radiofrequency signals."]
    ]
);


// ==========================================
// 4. BIOCHEMICAL ENGINEERING
// ==========================================

addSkill(
    "biochem-general-chemistry",
    "General Chemistry",
    BIOCHEM, "Beginner", "3 - 4 weeks",

    "Study chemical quantities, equilibrium, thermodynamics and solution chemistry.",

    [],

    [
        "Atomic structure",
        "Chemical bonding",
        "Moles and molar mass",
        "Stoichiometry",
        "Chemical equilibrium",
        "Thermodynamics"
    ],

    [
        ["Khan Academy Chemistry", "https://www.khanacademy.org/science/chemistry"],
        ["Chemistry LibreTexts", "https://chem.libretexts.org/"]
    ],

    ["Chemistry 2e - Free Textbook", "https://openstax.org/details/books/chemistry-2e"],

    "Understanding chemical calculations and theoretical material balances.",

    "One mole of water has a mass of approximately 18 g.",

    "Calculate the mass of two moles of water.",

    "Mass = 2 x 18 = 36 g.",

    [
        ["What is molarity?", "Moles of solute per liter of solution."],
        ["What is a mole?", "An amount containing approximately 6.022 x 10^23 elementary entities."]
    ]
);


addSkill(
    "biochem-biology",
    "Biology Fundamentals",
    BIOCHEM, "Beginner", "3 - 4 weeks",

    "Learn cell structure, biological molecules, genetics and cellular metabolism.",

    [],

    [
        "Prokaryotic and eukaryotic cells",
        "Proteins and enzymes",
        "Carbohydrates and lipids",
        "Cellular energy",
        "DNA and genetics",
        "Cell membranes"
    ],

    [
        ["Khan Academy Biology", "https://www.khanacademy.org/science/biology"],
        ["Biology LibreTexts", "https://bio.libretexts.org/"]
    ],

    ["Biology 2e - OpenStax", "https://openstax.org/details/books/biology-2e"],

    "Understanding biological systems involved in biochemical engineering.",

    "A cell membrane separates the internal cellular environment from its surroundings.",

    "Compare the structures of plant and animal cells using a labeled diagram.",

    "Plant cells have cell walls and typically chloroplasts. Animal cells do not.",

    [
        ["What is ATP?", "A molecule involved in cellular energy transfer."],
        ["What is an enzyme?", "A biological catalyst."],
        ["What is DNA?", "A molecule that stores genetic information."]
    ]
);


addSkill(
    "biochem-engineering-math",
    "Engineering Mathematics",
    BIOCHEM, "Beginner", "3 - 4 weeks",

    "Develop mathematical skills for modeling and solving engineering problems.",

    [],

    [
        "Differential calculus",
        "Integral calculus",
        "Differential equations",
        "Linear algebra",
        "Matrices",
        "Numerical methods"
    ],

    [
        ["Paul's Online Math Notes", "https://tutorial.math.lamar.edu/"],
        ["MIT Mathematics Courses", "https://ocw.mit.edu/"],
        ["Wolfram MathWorld", "https://mathworld.wolfram.com/"]
    ],

    ["Calculus Volume 1 - OpenStax", "https://openstax.org/details/books/calculus-volume-1"],

    "Mathematical modeling of engineering process variables.",

    "For y = 3x^2, the derivative is dy/dx = 6x. At x = 2, the derivative equals 12.",

    "Differentiate y = 4x^3.",

    "dy/dx = 12x^2.",

    [
        ["What does a derivative represent?", "The instantaneous rate of change."],
        ["What does integration represent?", "Accumulation, including area under a curve in suitable cases."],
        ["What is a differential equation?", "An equation involving a function and its derivatives."]
    ]
);


addSkill(
    "biochem-microbiology",
    "Microbiology",
    BIOCHEM, "Intermediate", "4 - 5 weeks",

    "Study microorganisms, their cellular organization and their conceptual roles in biochemical engineering.",

    ["biochem-general-chemistry", "biochem-biology"],

    [
        "Microorganism classification",
        "Bacterial cell structure",
        "Fungal cell structure",
        "Microbial metabolism concepts",
        "Microbial ecology",
        "Industrial microbiology overview"
    ],

    [
        ["American Society for Microbiology", "https://asm.org/"],
        ["Biology LibreTexts", "https://bio.libretexts.org/"]
    ],

    ["Microbiology - OpenStax", "https://openstax.org/details/books/microbiology"],

    "Understanding the conceptual roles of microorganisms in industrial and environmental processes.",

    "Bacteria lack a membrane-bound nucleus, while fungal cells have a membrane-bound nucleus.",

    "Compare bacterial and fungal cells using diagrams.",

    "Bacteria are prokaryotes. Fungi are eukaryotes.",

    [
        ["What is a microorganism?", "An organism generally too small to see without magnification."],
        ["Are bacteria prokaryotic?", "Yes."],
        ["Are fungi eukaryotic?", "Yes."]
    ]
);


addSkill(
    "biochem-heat-mass-transfer",
    "Heat & Mass Transfer",
    BIOCHEM, "Intermediate", "5 - 6 weeks",

    "Understand thermal energy transfer, diffusion and transport phenomena.",

    ["biochem-general-chemistry", "biochem-engineering-math"],

    [
        "Heat conduction",
        "Convection and radiation",
        "Thermal conductivity",
        "Diffusion principles",
        "Fick's law concepts",
        "Heat and mass balances"
    ],

    [
        ["LearnChemE", "https://learncheme.com/"],
        ["MIT OpenCourseWare", "https://ocw.mit.edu/"]
    ],

    ["University Physics Volume 2", "https://openstax.org/details/books/university-physics-volume-2"],

    "Analyzing theoretical thermal and material transport in engineering models.",

    "For an ideal wall, Q = kA deltaT / L. If k = 2, A = 1, deltaT = 10 and L = 0.5, the heat transfer rate is 40 W.",

    "Calculate the new heat transfer rate if the wall thickness doubles and other variables remain constant.",

    "The heat transfer rate becomes 20 W.",

    [
        ["What is conduction?", "Heat transfer through a material due to a temperature gradient."],
        ["What drives diffusion?", "A concentration gradient in the basic Fickian model."],
        ["What is convection?", "Heat transfer associated with fluid motion."]
    ]
);


addSkill(
    "biochem-bioreactor-design",
    "Bioreactor Design",
    BIOCHEM, "Advanced", "6 weeks",

    "Study theoretical bioreactor classifications, mathematical process models and engineering design concepts.",

    ["biochem-microbiology", "biochem-heat-mass-transfer"],

    [
        "Bioreactor classifications",
        "Batch and continuous system concepts",
        "Theoretical mass balances",
        "Residence time",
        "Process modeling",
        "Engineering safety principles"
    ],

    [
        ["LearnChemE Educational Resources", "https://learncheme.com/"],
        ["MIT OpenCourseWare", "https://ocw.mit.edu/"]
    ],

    ["Chemical Engineering LibreTexts", "https://eng.libretexts.org/"],

    "Interpreting conceptual biochemical process models and theoretical engineering balances.",

    "A hypothetical vessel with volume 100 L and flow rate 10 L/min has nominal residence time 100 / 10 = 10 minutes.",

    "Calculate the nominal residence time of a mathematical model with volume 60 L and flow rate 5 L/min.",

    "Residence time = 60 / 5 = 12 minutes.",

    [
        ["What is a mass balance?", "Accounting for material input, output, accumulation, generation and consumption."],
        ["What is residence time?", "A measure of how long material remains in a system."],
        ["What is a batch system?", "A system in which material is processed in separate batches."]
    ]
);


// ==========================================
// 5. AUTOMATED MANUFACTURING ENGINEERING
// ==========================================

addSkill(
    "auto-engineering-drawing",
    "Engineering Drawing",
    AUTO, "Beginner", "2 - 3 weeks",

    "Learn technical drawing, projections, dimensions and engineering graphical communication.",

    [],

    [
        "Drawing instruments and conventions",
        "Orthographic projections",
        "Isometric drawings",
        "Section views",
        "Dimensions and tolerances",
        "Drawing scales"
    ],

    [
        ["GD&T Basics", "https://www.gdandtbasics.com/"],
        ["FreeCAD Documentation", "https://wiki.freecad.org/"]
    ],

    ["Engineering LibreTexts", "https://eng.libretexts.org/"],

    "Communicating engineering geometry through standardized technical drawings.",

    "At a scale of 1:2, a feature measuring 100 mm is represented by 50 mm on paper.",

    "Calculate the drawing length of an 80 mm feature at a scale of 1:4.",

    "Drawing length = 80 / 4 = 20 mm.",

    [
        ["What is orthographic projection?", "Representing an object using perpendicular projection lines."],
        ["What is a drawing scale?", "The ratio of drawing dimensions to actual dimensions."],
        ["What is a tolerance?", "The permitted variation in a dimension."]
    ]
);


addSkill(
    "auto-manufacturing-basics",
    "Manufacturing Basics",
    AUTO, "Beginner", "3 - 4 weeks",

    "Understand manufacturing process classifications, material properties and production quality.",

    [],

    [
        "Engineering materials",
        "Manufacturing process classifications",
        "Casting and forming concepts",
        "Additive and subtractive manufacturing",
        "Quality inspection",
        "Production efficiency"
    ],

    [
        ["MIT OpenCourseWare", "https://ocw.mit.edu/"],
        ["NIST Manufacturing Resources", "https://www.nist.gov/topics/manufacturing"]
    ],

    ["Engineering LibreTexts", "https://eng.libretexts.org/"],

    "Comparing manufacturing methods and understanding production quality requirements.",

    "Additive manufacturing builds material, while subtractive manufacturing removes material.",

    "Classify 3D printing and milling according to their manufacturing principles.",

    "3D printing is additive. Milling is subtractive.",

    [
        ["What is manufacturing?", "Transforming materials into products."],
        ["Why are tolerances important?", "They define acceptable dimensional variation."],
        ["What is quality control?", "Checking whether products satisfy specified requirements."]
    ]
);


addSkill(
    "auto-cad",
    "CAD Fundamentals",
    AUTO, "Beginner", "3 - 4 weeks",

    "Learn computer-aided design, geometric modeling and parametric drawing.",

    ["auto-engineering-drawing"],

    [
        "2D sketching",
        "Geometric constraints",
        "Parametric modeling",
        "3D solid geometry",
        "Assembly concepts",
        "Engineering drawing export"
    ],

    [
        ["Onshape Learning Center", "https://learn.onshape.com/"],
        ["FreeCAD Documentation", "https://wiki.freecad.org/"],
        ["Autodesk Education", "https://www.autodesk.com/education/"]
    ],

    ["FreeCAD Manual", "https://wiki.freecad.org/Manual:Introduction"],

    "Creating virtual engineering models and technical drawings.",

    "A rectangular CAD sketch with dimensions 20 mm and 30 mm has area 600 square mm.",

    "Draw a virtual rectangle measuring 40 mm by 25 mm and calculate its area.",

    "Area = 40 x 25 = 1000 square mm.",

    [
        ["What does CAD stand for?", "Computer-Aided Design."],
        ["What is a parametric constraint?", "A rule that controls geometric dimensions or relationships."],
        ["What is a 3D model?", "A digital representation of an object in three dimensions."]
    ]
);


addSkill(
    "auto-cnc-machining",
    "CNC Machining",
    AUTO, "Intermediate", "4 - 5 weeks",

    "Understand computer numerical control, coordinate systems and virtual manufacturing models.",

    ["auto-manufacturing-basics", "auto-cad"],

    [
        "CNC terminology",
        "Cartesian coordinate systems",
        "Machine axis concepts",
        "CAD and CAM relationships",
        "Virtual toolpath visualization",
        "Manufacturing safety principles"
    ],

    [
        ["MIT OpenCourseWare", "https://ocw.mit.edu/"],
        ["FreeCAD Documentation", "https://wiki.freecad.org/"]
    ],

    ["Engineering LibreTexts", "https://eng.libretexts.org/"],

    "Understanding coordinate geometry and virtual manufacturing diagrams.",

    "A virtual point moves from (0,0) to (3,4). Its straight-line distance is sqrt(9 + 16) = 5 units.",

    "Calculate the distance between (0,0) and (6,8) on a virtual coordinate plot.",

    "Distance = sqrt(36 + 64) = 10 units.",

    [
        ["What does CNC stand for?", "Computer Numerical Control."],
        ["What does CAM stand for?", "Computer-Aided Manufacturing."],
        ["What is a coordinate system?", "A mathematical system for representing positions."]
    ]
);


addSkill(
    "auto-plc-programming",
    "PLC Programming",
    AUTO, "Intermediate", "5 - 6 weeks",

    "Study programmable logic controllers and digital logic using virtual automation examples.",

    ["auto-manufacturing-basics"],

    [
        "PLC architecture concepts",
        "Digital inputs and outputs",
        "Boolean logic",
        "Ladder logic fundamentals",
        "Virtual timers and counters",
        "PLC scan cycle"
    ],

    [
        ["CODESYS Documentation", "https://content.helpme-codesys.com/"],
        ["OpenPLC Project", "https://openplcproject.com/"],
        ["All About Circuits - Digital Textbook", "https://www.allaboutcircuits.com/textbook/digital/"]
    ],

    ["Digital Logic Textbook", "https://www.allaboutcircuits.com/textbook/digital/"],

    "Understanding simulated industrial control logic and automated decision systems.",

    "An AND gate produces output 1 only when both inputs are 1.",

    "Write the truth table of a two-input OR gate.",

    "00 = 0, 01 = 1, 10 = 1, 11 = 1.",

    [
        ["What does PLC stand for?", "Programmable Logic Controller."],
        ["What is a PLC scan cycle?", "A repeated cycle of reading inputs, executing logic and updating outputs."],
        ["What is Boolean logic?", "Logic based on true and false values."]
    ]
);


addSkill(
    "auto-industrial-robotics",
    "Industrial Robotics",
    AUTO, "Advanced", "5 - 6 weeks",

    "Understand industrial robot classifications, motion geometry and virtual production systems.",

    ["auto-cnc-machining", "auto-plc-programming"],

    [
        "Industrial robot classifications",
        "Robot coordinate frames",
        "Degrees of freedom",
        "End-effector concepts",
        "Virtual production cells",
        "Industrial robot safety principles"
    ],

    [
        ["Modern Robotics", "https://modernrobotics.northwestern.edu/"],
        ["ROS Documentation", "https://docs.ros.org/"],
        ["Webots Simulator", "https://cyberbotics.com/"]
    ],

    ["Modern Robotics Textbook", "https://modernrobotics.northwestern.edu/"],

    "Understanding virtual robotic production cells and automated manufacturing systems.",

    "A simulated robot travels 0.5 m in 2 seconds. Average speed = 0.5 / 2 = 0.25 m/s.",

    "Calculate the average speed of a virtual robot moving 0.9 m in 3 seconds.",

    "Average speed = 0.9 / 3 = 0.3 m/s.",

    [
        ["What is an end effector?", "A device at the end of a robot arm that interacts with its task."],
        ["What is a robot joint?", "A connection that permits relative motion between robot links."],
        ["Why is robot simulation useful?", "It allows engineers to study virtual motion and system behavior."]
    ]
);


// ==========================================
// Make data available to details.js
// ==========================================

window.SKILLS_DATA = SKILLS_DATA;

// ==========================================
// YouTube Educational Resources
// ==========================================

const VIDEO_COURSES = {

    // Information and Communications

    "programming-basics": [
        ["C++ Course - Elzero (Arabic)",
         "https://elzero.org/study/cplusplus-study-plan/"],

        ["C++ Full Course - freeCodeCamp (English)",
         "https://www.youtube.com/watch?v=vLnPwxZdW4Y"]
    ],

    "html-css": [
        ["HTML Course - Elzero (Arabic)",
         "https://elzero.org/study/html-2021-study-plan/"],

        ["CSS Course - Elzero (Arabic)",
         "https://elzero.org/study/css-2021-study-plan/"]
    ],

    "networking-basics": [
        ["Networking Video Library - Neso Academy",
         "https://www.youtube.com/@nesoacademy/playlists"]
    ],

    "ccna": [
        ["CCNA Course - Jeremy's IT Lab",
         "https://www.youtube.com/playlist?list=PLxbwE86jKRgMpuZuLBivzl4ErQ7FzvM7T"]
    ],

    "wireless-communication": [
        ["Communication Engineering Video Library",
         "https://www.youtube.com/@nesoacademy/playlists"]
    ],

    "iot": [
        ["IoT and Arduino Video Library",
         "https://www.youtube.com/@Arduino/playlists"]
    ],


    // Mechatronics Engineering

    "mecha-engineering-mechanics": [
        ["Engineering Mechanics - Jeff Hanson",
         "https://www.youtube.com/@1234jhanson/playlists"]
    ],

    "mecha-electrical-circuits": [
        ["Electrical Engineering - Neso Academy",
         "https://www.youtube.com/@nesoacademy/playlists"]
    ],

    "mecha-programming": [
        ["Python Full Course - freeCodeCamp",
         "https://www.youtube.com/watch?v=rfscVS0vtbw"],

        ["MATLAB Video Library",
         "https://www.youtube.com/@MATLAB/playlists"]
    ],

    "mecha-sensors-actuators": [
        ["Arduino Educational Video Library",
         "https://www.youtube.com/@Arduino/playlists"]
    ],

    "mecha-control-systems": [
        ["Control Systems Lectures - Brian Douglas",
         "https://www.youtube.com/channel/UCq0imsn84ShAe9PBOFnoIrg"],

        ["Control Systems - MATLAB Video Library",
         "https://www.youtube.com/@MATLAB/playlists"]
    ],

    "mecha-robotics": [
        ["Modern Robotics Course Videos",
         "https://modernrobotics.northwestern.edu/"]
    ],


    // Biomedical Engineering

    "biomed-anatomy-physiology": [
        ["Anatomy and Physiology - Crash Course",
         "https://www.youtube.com/playlist?list=PL8dPuuaLjXtOAKed_MxxWBNaPno5h3Zs8"]
    ],

    "biomed-medical-terminology": [
        ["Medical Education Video Library",
         "https://www.youtube.com/@Osmosis/playlists"]
    ],

    "biomed-electronics": [
        ["Electronics Video Library - Neso Academy",
         "https://www.youtube.com/@nesoacademy/playlists"]
    ],

    "biomed-instrumentation": [
        ["Biomedical Engineering Video Library - NPTEL",
         "https://www.youtube.com/@nptelhrd/playlists"]
    ],

    "biomed-signal-processing": [
        ["Signal Processing Video Library - MATLAB",
         "https://www.youtube.com/@MATLAB/playlists"]
    ],

    "biomed-medical-imaging": [
        ["Medical Imaging Educational Video Library",
         "https://www.youtube.com/@Radiopaedia/playlists"]
    ],


    // Biochemical Engineering

    "biochem-general-chemistry": [
        ["Chemistry - Crash Course",
         "https://www.youtube.com/playlist?list=PL8dPuuaLjXtPHzzYuWy6fYEaX9mQQ8oGr"],

        ["Chemistry Video Library",
         "https://www.youtube.com/@TheOrganicChemistryTutor/playlists"]
    ],

    "biochem-biology": [
        ["Biology - Khan Academy Video Library",
         "https://www.youtube.com/@khanacademy/playlists"]
    ],

    "biochem-engineering-math": [
        ["Essence of Calculus - 3Blue1Brown",
         "https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr"],

        ["Engineering Mathematics Video Library",
         "https://www.youtube.com/@ProfessorLeonard/playlists"]
    ],

    "biochem-microbiology": [
        ["Microbiology Educational Video Library",
         "https://www.youtube.com/@khanacademy/playlists"]
    ],

    "biochem-heat-mass-transfer": [
        ["Heat and Mass Transfer - LearnChemE",
         "https://www.youtube.com/@LearnChemE/playlists"],

        ["Chemical Engineering Lectures",
         "https://www.youtube.com/channel/UC2ZMkfNuVNSfe60JGldXsAA"]
    ],

    "biochem-bioreactor-design": [
        ["Biochemical Engineering Video Library",
         "https://www.youtube.com/@nptelhrd/playlists"]
    ],


    // Automated Manufacturing Engineering

    "auto-engineering-drawing": [
        ["Engineering Drawing Video Library",
         "https://www.youtube.com/@nptelhrd/playlists"]
    ],

    "auto-manufacturing-basics": [
        ["Manufacturing Engineering Video Library",
         "https://www.youtube.com/@nptelhrd/playlists"]
    ],

    "auto-cad": [
        ["CAD Learning Video Library",
         "https://www.youtube.com/@FreeCAD/playlists"]
    ],

    "auto-cnc-machining": [
        ["Manufacturing Theory Video Library",
         "https://www.youtube.com/@nptelhrd/playlists"]
    ],

    "auto-plc-programming": [
        ["Industrial Automation Theory - RealPars",
         "https://www.youtube.com/@realpars/playlists"]
    ],

    "auto-industrial-robotics": [
        ["Modern Robotics Course Videos",
         "https://modernrobotics.northwestern.edu/"]
    ]
};


// Add videos to each skill

Object.keys(VIDEO_COURSES).forEach(function(id) {

    if (SKILLS_DATA[id]) {

        SKILLS_DATA[id].videos =
            VIDEO_COURSES[id].map(function(video) {

                return {
                    label: video[0],
                    url: video[1]
                };

            });

    }

});
