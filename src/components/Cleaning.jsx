import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, MapPin, Star, CheckCircle, Sparkles, Home, Building, Droplets, Zap, Utensils, Dumbbell, Eye, Wind, Trash2 } from 'lucide-react';

const CleaningCompanyWebsite = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const residentialServices = [
        {
            title: "Weekly, Bi-Weekly & Monthly Cleanings",
            description: "Never want to worry about cleaning your house again? Then this is the package for you. These Cleans are usually recurring cleans that are booked by our long term clients."
        },
        {
            title: "Deep Cleaning (Move In/Out)",
            description: "Deep Cleans usually take place at the beginning of a clients clean to ensure the household is well maintained from the beginning. Deep Cleans also tend to take place during a Move In/Out process."
        },
        {
            title: "Spring Cleaning",
            description: "Perfect for Clients who require a little hand in helping get their house back to perfection. Similar to a Deep Clean, these cleans are highly customizable and tailored to your needs. We make cleaning simple!"
        },
        {
            title: "After Party & Post Renovation",
            description: "We're here to clean up the mess! No matter how big or small we'll get it done at an affordable price. This way, you can have all the fun you want, and make all the mess you want, without having to worry about a single thing!"
        }
    ];

    const commercialServices = [
        {
            icon: <Home className="w-8 h-8" />,
            title: "Airbnb Cleaning",
            description: "With time management being one of our team's strongest attributes, you can trust that we'll meet quick turn-overtimes with ease, while providing your customers with a clean and spotless environment, Ultimately improving reviews and boosting your listing!"
        },
        {
            icon: <Building className="w-8 h-8" />,
            title: "Office Cleaning",
            description: "Whether it be early in the morning, late at night or during the middle of the day, we are used to all sorts of time-frames. We are committed to performing our cleans at a time that is most convenient for our clients."
        },
        {
            icon: <Utensils className="w-8 h-8" />,
            title: "Restaurants",
            description: "Yes, we are used to cleaning during closing hours! With a team of trained professionals, we know how to take care of your equipment. We understand the importance of Food Health Safety and can assure you that we will leave your restaurant spotless."
        },
        {
            icon: <Dumbbell className="w-8 h-8" />,
            title: "Sport Facilities",
            description: "From Gym's to Dance Studios, we've been through it all. Clean washrooms, sanitized high touch areas and spotless mirrors are always a must! We are available to perform this cleans during after-hours for your convenience."
        }
    ];

    const extendedServices = [
        {
            icon: <Eye className="w-10 h-10" />,
            title: "Window Washing",
            description: "We take great pride in providing top-notch window washing services that bring clarity and brilliance to your surroundings. Our team of skilled professionals is committed to ensuring streak-free, spotless windows that allow natural light to flood in."
        },
        {
            icon: <Zap className="w-10 h-10" />,
            title: "Pressure Washing",
            description: "Our pressure washing services are tailored to rejuvenate and restore your property. Our team uses cutting-edge equipment to blast away dirt, grime, and unsightly stains from surfaces, leaving them looking as good as new."
        },
        {
            icon: <Droplets className="w-10 h-10" />,
            title: "Carpet Cleaning",
            description: "Our carpet cleaning services are tailored to rejuvenate and restore your carpets! Our team uses cutting-edge equipment to blast away dirt, grime, and unsightly stains from surfaces, leaving them looking as good as new."
        },
        {
            icon: <Wind className="w-10 h-10" />,
            title: "Gutter Cleaning",
            description: "Keep your gutters clear and your home protected with our expert gutter cleaning service. Our team ensures thorough removal of debris and leaves to prevent clogs and water damage."
        },
        {
            icon: <Trash2 className="w-10 h-10" />,
            title: "Junk Removal",
            description: "Declutter effortlessly with our reliable junk removal service. Whether you're clearing out a basement, renovating a space, or simply downsizing, our team is equipped to handle all your removal needs swiftly and responsibly."
        },
        {
            icon: <Sparkles className="w-10 h-10" />,
            title: "Kitchen Deep Clean",
            description: "We understand that the kitchen is the heart of every home, and maintaining its cleanliness is essential for a healthy and inviting space. Our kitchen deep cleaning service is designed to exceed your expectations."
        }
    ];

    const credentials = [
        "Fully Insured",
        "Incorporated",
        "Locally Owned and Operated",
        "Provide Regularly Scheduled Cleaning",
    ];

    const navItems = ['Home', 'Services', 'About', 'Contact'];

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId.toLowerCase());
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setIsMenuOpen(false);
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Navigation */}
            <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-xl py-4' : 'bg-white lg:bg-transparent py-6'
                }`}>
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 rounded-2xl flex items-center justify-center transform rotate-12 hover:rotate-0 transition-transform duration-300">
                                <Sparkles className="w-6 h-6 text-white" />
                            </div>
                            <span className={`text-2xl font-black transition-colors duration-300 ${isScrolled ? 'text-gray-900' : 'text-gray-900 lg:text-white'
                                }`}>
                                All-Star<span className={isScrolled ? 'text-orange-500' : 'text-orange-500 lg:text-yellow-300'}> Cleaning</span>
                            </span>
                        </div>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex space-x-8">
                            {navItems.map((item) => (
                                <button
                                    key={item}
                                    onClick={() => scrollToSection(item)}
                                    className={`font-bold text-lg transition-all duration-300 hover:scale-105 ${isScrolled
                                        ? 'text-gray-800 hover:text-orange-600 hover:cursor-pointer'
                                        : 'text-gray-800 lg:text-white hover:text-orange-600 hover:lg:text-yellow-300 hover:cursor-pointer'
                                        }`}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>

                        {/* Mobile menu button */}
                        <div className="lg:hidden">
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className={`p-2 rounded-lg transition-all duration-300 text-gray-900 bg-gray-100`}
                            >
                                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Navigation */}
                    {isMenuOpen && (
                        <div className="lg:hidden mt-6 bg-white rounded-2xl shadow-xl p-6 border-2 border-orange-200">
                            {navItems.map((item) => (
                                <button
                                    key={item}
                                    onClick={() => scrollToSection(item)}
                                    className="block w-full text-left py-3 text-gray-800 hover:text-orange-600 transition-colors font-bold text-lg border-b border-gray-100 last:border-b-0"
                                >
                                    {item}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </nav >

            {/* Hero Section */}
            < section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pb-5 pt-30 lg:pt-0" >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-700" />
                <div className="absolute inset-0 bg-black bg-opacity-20" />

                {/* Floating Elements */}
                <div className="absolute top-20 left-10 w-16 h-16 lg:w-24 lg:h-24 bg-orange-400 rounded-full opacity-70 animate-pulse"></div>
                <div className="absolute top-40 right-16 w-12 h-12 lg:w-20 lg:h-20 bg-yellow-400 rounded-full opacity-60 animate-pulse delay-100"></div>
                <div className="absolute bottom-32 left-20 w-10 h-10 lg:w-16 lg:h-16 bg-pink-400 rounded-full opacity-80 animate-pulse delay-300"></div>
                <div className="absolute bottom-24 right-12 w-14 h-14 lg:w-22 lg:h-22 bg-red-400 rounded-full opacity-70 animate-pulse delay-500"></div>

                <div className="relative z-10 text-center text-white max-w-6xl mx-auto px-6">
                    <div className="mb-12">
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight transform hover:scale-105 transition-transform duration-300 drop-shadow-2xl">
                            YES, WE ARE...
                        </h1>
                        <div className="text-2xl md:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-orange-300 via-yellow-300 to-red-300 bg-clip-text text-transparent mb-8 drop-shadow-lg">
                            THE CLEANING EXPERTS!
                        </div>
                    </div>

                    {/* Credentials Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12 max-w-5xl mx-auto">
                        {credentials.map((credential, index) => (
                            <div key={index} className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-4 lg:p-6 border-2 border-white border-opacity-30 hover:bg-opacity-30 transition-all duration-300 transform hover:scale-105">
                                <div className="flex flex-col items-center text-center space-y-3">
                                    <CheckCircle className="w-12 h-12 text-green-300 flex-shrink-0" />
                                    <span className="text-black font-bold text-md">{credential}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <button
                            onClick={() => scrollToSection('contact')}
                            className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white px-8 py-4 lg:px-12 lg:py-6 rounded-full text-xl lg:text-2xl font-black transition-all duration-300 transform hover:scale-105 shadow-2xl border-4 border-white
                            hover:cursor-pointer"
                        >
                            GET YOUR QUOTE TODAY
                        </button>
                        <button
                            onClick={() => scrollToSection('services')}
                            className="border-4 border-white text-white cursor-pointer hover:bg-white hover:text-purple-600 px-8 py-4 lg:px-12 lg:py-6 rounded-full text-xl lg:text-2xl font-black transition-all duration-300 transform hover:scale-105 shadow-2x hover:border-purple-600"
                        >
                            OUR SERVICES
                        </button>
                    </div>
                </div>
            </section >

            {/* Services Section */}
            < section id="services" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50" >
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-5xl font-black text-gray-900 mb-6">Our Services Include:</h2>
                    </div>

                    {/* Residential Services */}
                    <div className="mb-20">
                        <h3 className="text-2xl lg:text-4xl font-black text-indigo-600 mb-12 text-center">Residential Services</h3>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {residentialServices.map((service, index) => (
                                <div key={index} className="bg-white rounded-2xl p-6 lg:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-4 border-indigo-100 hover:border-indigo-300 group">
                                    <div className="flex items-start space-x-4">
                                        <div className="w-6 h-6 bg-indigo-500 rounded-full mt-2 flex-shrink-0 group-hover:scale-125 transition-transform duration-300"></div>
                                        <div>
                                            <h4 className="text-lg lg:text-xl font-black text-gray-900 mb-4 group-hover:text-indigo-600 transition-colors duration-300">{service.title}</h4>
                                            <p className="text-gray-700 leading-relaxed text-base">{service.description}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Commercial Services */}
                    <div className="mb-20">
                        <h3 className="text-2xl lg:text-4xl font-black text-orange-600 mb-12 text-center">Commercial Services</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {commercialServices.map((service, index) => (
                                <div key={index} className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-4 border-orange-100 hover:border-orange-300 group">
                                    <div className="text-center">
                                        <div className="text-orange-600 mb-4 flex justify-center group-hover:scale-110 transition-transform duration-300">{service.icon}</div>
                                        <h4 className="text-lg font-black text-gray-900 mb-4 group-hover:text-orange-600 transition-colors duration-300">{service.title}</h4>
                                        <p className="text-gray-700 leading-relaxed text-sm">{service.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-8 text-white text-center shadow-2xl transform hover:scale-105 transition-all duration-300">
                            <h4 className="text-xl lg:text-2xl font-black mb-6">Other Commercial Services Include:</h4>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-base lg:text-lg font-bold">
                                <div className="hover:scale-110 transition-transform duration-300">Retail & Industrial Buildings</div>
                                <div className="hover:scale-110 transition-transform duration-300">Dealerships</div>
                                <div className="hover:scale-110 transition-transform duration-300">Health and Dental Clinics</div>
                                <div className="hover:scale-110 transition-transform duration-300">Gym and Spa Facilities</div>
                            </div>
                        </div>
                    </div>

                    {/* Extended Services */}
                    <div>
                        <h3 className="text-2xl lg:text-4xl font-black text-red-600 mb-12 text-center">Extended Services:</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {extendedServices.map((service, index) => (
                                <div key={index} className="bg-white rounded-2xl p-6 lg:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-4 border-red-100 hover:border-red-300 group">
                                    <div className="text-center">
                                        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-red-500 to-pink-500 rounded-full text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                                            {service.icon}
                                        </div>
                                        <h4 className="text-lg lg:text-xl font-black text-gray-900 mb-4 group-hover:text-red-600 transition-colors duration-300">{service.title}</h4>
                                        <p className="text-gray-700 leading-relaxed text-sm lg:text-base">{service.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section >

            {/* About/Credentials Section */}
            < section id="about" className="py-20 bg-gradient-to-br from-yellow-100 via-orange-100 to-red-100" >
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-5xl font-black text-gray-900 mb-8">Yes, We Are...</h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {credentials.map((credential, index) => (
                                <div key={index} className="bg-white rounded-2xl p-6 shadow-xl border-4 border-yellow-200 hover:border-yellow-400 transition-all duration-300 transform hover:scale-105 group">
                                    <div className="flex flex-col items-center text-center space-y-4">
                                        <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                            <CheckCircle className="w-8 h-8 text-white" />
                                        </div>
                                        <h4 className="text-gray-900 text-base group-hover:text-orange-600 transition-colors duration-300">{credential}</h4>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="bg-white rounded-2xl p-8 shadow-2xl border-4 border-orange-200 transform hover:scale-105 transition-all duration-300">
                            <div className="text-center">
                                <h3 className="text-2xl lg:text-3xl font-black text-gray-900 mb-8">Why Choose All-Star Cleaning?</h3>
                                <div className="space-y-6 text-left max-w-lg mx-auto lg:max-w-none">
                                    <div className="flex items-start space-x-4">
                                        <Star className="w-6 h-6 text-yellow-500 mt-1 flex-shrink-0" />
                                        <div>
                                            <h4 className="font-black text-gray-900 text-lg mb-2">Ottawa Locally Owned</h4>
                                            <p className="text-gray-600 text-base">Supporting our local community with pride and dedication</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start space-x-4">
                                        <Star className="w-6 h-6 text-yellow-500 mt-1 flex-shrink-0" />
                                        <div>
                                            <h4 className="font-black text-gray-900 text-lg mb-2">Fully Insured & Incorporated</h4>
                                            <p className="text-gray-600 text-base">Complete protection and peace of mind for every service</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start space-x-4">
                                        <Star className="w-6 h-6 text-yellow-500 mt-1 flex-shrink-0" />
                                        <div>
                                            <h4 className="font-black text-gray-900 text-lg mb-2">Background Checked Team</h4>
                                            <p className="text-gray-600 text-base">Trusted professionals you can rely on in your space</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start space-x-4">
                                        <Star className="w-6 h-6 text-yellow-500 mt-1 flex-shrink-0" />
                                        <div>
                                            <h4 className="font-black text-gray-900 text-lg mb-2">We Make Cleaning Simple!</h4>
                                            <p className="text-gray-600 text-base">Customizable services tailored perfectly to your needs</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section >

            {/* Contact Section */}
            < section id="contact" className="py-20 bg-gradient-to-br from-orange-500 via-red-500 to-pink-500" >
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-5xl font-black text-white mb-8 drop-shadow-2xl">Get Your QUOTE Today!</h2>
                        <p className="text-xl lg:text-2xl text-white font-bold drop-shadow-lg">Ready to experience the All-Star Cleaning difference?</p>
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
                        {/* Contact Info */}
                        <div className="space-y-8">
                            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-6 lg:p-8 border-4 border-yellow-300 border-opacity-30 transform hover:scale-105 hover:border-orange-500 transition-all duration-300 hover:bg-opacity-30 hover:shadow-sm hover:shadow-black/15">
                                <div className="flex items-start space-x-6">
                                    <Phone className="w-8 h-8 text-orange-500 mt-2 flex-shrink-0" />
                                    <div className="flex-1">
                                        <h4 className="font-black text-black mb-2 text-xl">Call Us Now!</h4>
                                        <p className="text-black text-lg font-bold">(613) 501-1308</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-6 lg:p-8 border-4 border-yellow-300 border-opacity-30 transform hover:scale-105 hover:border-orange-500 transition-all duration-300 hover:bg-opacity-30 hover:shadow-sm hover:shadow-black/15">
                                <div className="flex items-start space-x-6">
                                    <Mail className="w-8 h-8 text-orange-500 mt-2 flex-shrink-0" />
                                    <div className="flex-1">
                                        <h4 className="font-black text-black mb-2 text-xl">Email Us!</h4>
                                        <p className="text-black text-lg font-bold mb-1">abdoul@allstarcleaning.ca</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-6 lg:p-8 border-4 border-yellow-300 border-opacity-30 transform hover:scale-105 hover:border-orange-500 transition-all duration-300 hover:bg-opacity-30 hover:shadow-sm hover:shadow-black/15">
                                <div className="flex items-start space-x-6">
                                    <MapPin className="w-8 h-8 text-orange-500 mt-2 flex-shrink-0" />
                                    <div className="flex-1">
                                        <h4 className="font-black text-black mb-2 text-xl">Service Areas</h4>
                                        <p className="text-black text-lg font-bold mb-1">Ottawa & Surrounding Areas</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="bg-white rounded-2xl p-8 shadow-2xl border-4 border-yellow-300 transform hover:scale-105 hover:border-orange-500 transition-all duration-300">
                            <h3 className="text-2xl lg:text-3xl font-black text-gray-900 mb-8 text-center">Request Your Free Quote!</h3>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <input
                                        type="text"
                                        placeholder="First Name"
                                        className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:ring-2 focus:ring-orange-300 focus:border-orange-500 transition-all duration-300 font-semibold text-base focus:outline-none"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Last Name"
                                        className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:ring-2 focus:ring-orange-300 focus:border-orange-500 transition-all duration-300 font-semibold text-base focus:outline-none"
                                    />
                                </div>

                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:ring-2 focus:ring-orange-300 focus:border-orange-500 transition-all duration-300 font-semibold text-base focus:outline-none"
                                />

                                <input
                                    type="tel"
                                    placeholder="Phone Number"
                                    className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:ring-2 focus:ring-orange-300 focus:border-orange-500 transition-all duration-300 font-semibold text-base focus:outline-none"
                                />

                                <select className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:ring-2 focus:ring-orange-300 focus:border-orange-500 transition-all duration-300 font-semibold text-base focus:outline-none">
                                    <option value="">Select Service Type</option>
                                    <option value="residential">Residential Cleaning</option>
                                    <option value="commercial">Commercial Cleaning</option>
                                    <option value="deep">Deep Cleaning</option>
                                    <option value="extended">Extended Services</option>
                                </select>

                                <textarea
                                    rows="4"
                                    placeholder="Tell us about your cleaning needs..."
                                    className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:ring-2 focus:ring-orange-300 focus:border-orange-500 transition-all duration-300 resize-none font-semibold text-base focus:outline-none"
                                ></textarea>

                                <button
                                    onClick={() => alert('To be implemented. Need an email service provider (prob Twilio) to email the data populated in the form to inbox.')}
                                    className="w-full bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white py-4 px-6 rounded-xl font-black text-lg lg:text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl border-2 border-white focus:outline-none cursor-pointer"
                                >
                                    GET MY FREE QUOTE NOW!
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section >

            {/* Footer */}
            < footer className="bg-gray-900 text-white py-16" >
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <div className="lg:col-span-1">
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 rounded-2xl flex items-center justify-center transform rotate-12 hover:rotate-0 transition-transform duration-300">
                                    <Sparkles className="w-6 h-6 text-white" />
                                </div>
                                <span className="text-2xl font-black">
                                    All-Star<span className="text-orange-400"> Cleaning</span>
                                </span>
                            </div>
                            <p className="text-gray-400 font-semibold text-base leading-relaxed">
                                Ottawa's premier cleaning service. Making your space sparkle with professional care and local pride!
                            </p>
                            <div className="mt-4 text-yellow-400 font-black text-lg">
                                WE MAKE CLEANING SIMPLE!
                            </div>
                        </div>

                        <div>
                            <h4 className="font-black mb-6 text-lg text-indigo-400">Residential Services</h4>
                            <ul className="space-y-3 text-gray-300 font-semibold text-base">
                                <li className="hover:text-indigo-400 transition-colors duration-300 cursor-pointer">Scheduled Cleaning</li>
                                <li className="hover:text-indigo-400 transition-colors duration-300 cursor-pointer">Deep Cleaning</li>
                                <li className="hover:text-indigo-400 transition-colors duration-300 cursor-pointer">Spring Cleaning</li>
                                <li className="hover:text-indigo-400 transition-colors duration-300 cursor-pointer">Move In/Out Cleaning</li>
                                <li className="hover:text-indigo-400 transition-colors duration-300 cursor-pointer">Post-Party Cleanup</li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-black mb-6 text-lg text-orange-400">Commercial Services</h4>
                            <ul className="space-y-3 text-gray-300 font-semibold text-base">
                                <li className="hover:text-orange-400 transition-colors duration-300 cursor-pointer">Office Cleaning</li>
                                <li className="hover:text-orange-400 transition-colors duration-300 cursor-pointer">Restaurant Cleaning</li>
                                <li className="hover:text-orange-400 transition-colors duration-300 cursor-pointer">Airbnb Cleaning</li>
                                <li className="hover:text-orange-400 transition-colors duration-300 cursor-pointer">Sport Facilities</li>
                                <li className="hover:text-orange-400 transition-colors duration-300 cursor-pointer">Retail Spaces</li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-black mb-6 text-lg text-red-400">Get In Touch</h4>
                            <ul className="space-y-3 text-gray-300 font-semibold text-base">
                                <li className="hover:text-red-400 transition-colors duration-300">
                                    <Phone className="w-4 h-4 inline mr-2" />
                                    (613) 555-1308
                                </li>
                                <li className="hover:text-red-400 transition-colors duration-300">
                                    <Mail className="w-4 h-4 inline mr-2" />
                                    abdoul@allstarcleaning.ca
                                </li>
                                <li className="hover:text-red-400 transition-colors duration-300">
                                    <MapPin className="w-4 h-4 inline mr-2" />
                                    Ottawa, Ontario
                                </li>
                                <li className="text-yellow-400 font-black">
                                    ⭐ Locally Owned & Operated!
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-800 mt-12 pt-8">
                        <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
                            <p className="text-gray-400 font-bold text-base text-center lg:text-left">
                                &copy; 2025 All-Star Cleaning. All rights reserved. | Fully Insured & Background Checked
                            </p>
                            <div className="flex space-x-6 text-sm font-semibold">
                                <button
                                    onClick={() => alert("Redirect to another page")}
                                    href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-300">
                                    Privacy Policy
                                </button>
                                <button
                                    onClick={() => alert("Redirect to another page.")}
                                    href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-300">Terms of Service
                                </button>
                                <button
                                    onClick={() => alert("Redirect to another page.")}
                                    href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-300">
                                    Insurance Info
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </footer >
        </div >
    );
};

export default CleaningCompanyWebsite;
