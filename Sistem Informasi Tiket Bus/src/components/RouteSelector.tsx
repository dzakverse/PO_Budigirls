import { useState } from 'react';
import { MapPin, Clock, Bus, CreditCard } from 'lucide-react';
import { busData } from '../data/busData';

interface SelectedRoute {
  departure: string;
  destination: string;
  time: string;
}

export function RouteSelector() {
  const [selectedRoute, setSelectedRoute] = useState<SelectedRoute>({
    departure: '',
    destination: '',
    time: '',
  });

  const departures = Object.keys(busData);
  const destinations = selectedRoute.departure ? Object.keys(busData[selectedRoute.departure] || {}) : [];
  const times = selectedRoute.departure && selectedRoute.destination
    ? busData[selectedRoute.departure]?.[selectedRoute.destination]?.map(schedule => schedule.time) || []
    : [];

  const getRouteInfo = () => {
    if (!selectedRoute.departure || !selectedRoute.destination || !selectedRoute.time) {
      return null;
    }

    const schedules = busData[selectedRoute.departure]?.[selectedRoute.destination];
    return schedules?.find(s => s.time === selectedRoute.time);
  };

  const routeInfo = getRouteInfo();

  const handleDepartureChange = (value: string) => {
    setSelectedRoute({ departure: value, destination: '', time: '' });
  };

  const handleDestinationChange = (value: string) => {
    setSelectedRoute({ ...selectedRoute, destination: value, time: '' });
  };

  const handleTimeChange = (value: string) => {
    setSelectedRoute({ ...selectedRoute, time: value });
  };

  return (
    <section id="route-section" className="min-h-screen py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl text-center mb-12 text-gray-800">Pilih Rute & Jadwal</h2>
        
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="space-y-6">
              {/* Departure Location */}
              <div>
                <label className="flex items-center gap-2 mb-3 text-gray-700">
                  <MapPin className="w-5 h-5 text-indigo-600" />
                  <span>Lokasi Keberangkatan</span>
                </label>
                <select
                  value={selectedRoute.departure}
                  onChange={(e) => handleDepartureChange(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition-colors"
                >
                  <option value="">Pilih kota keberangkatan</option>
                  {departures.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              {/* Destination */}
              <div>
                <label className="flex items-center gap-2 mb-3 text-gray-700">
                  <MapPin className="w-5 h-5 text-indigo-600" />
                  <span>Tujuan Perjalanan</span>
                </label>
                <select
                  value={selectedRoute.destination}
                  onChange={(e) => handleDestinationChange(e.target.value)}
                  disabled={!selectedRoute.departure}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition-colors disabled:bg-gray-100 disabled:cursor-not-allowed"
                >
                  <option value="">Pilih kota tujuan</option>
                  {destinations.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              {/* Time */}
              <div>
                <label className="flex items-center gap-2 mb-3 text-gray-700">
                  <Clock className="w-5 h-5 text-indigo-600" />
                  <span>Jam Keberangkatan</span>
                </label>
                <select
                  value={selectedRoute.time}
                  onChange={(e) => handleTimeChange(e.target.value)}
                  disabled={!selectedRoute.destination}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition-colors disabled:bg-gray-100 disabled:cursor-not-allowed"
                >
                  <option value="">Pilih jam keberangkatan</option>
                  {times.map((time) => (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Summary Section */}
          <div>
            {routeInfo ? (
              <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-2xl shadow-xl p-8 text-white sticky top-8">
                <h3 className="text-2xl mb-6">Informasi Perjalanan</h3>
                
                <div className="space-y-4">
                  <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-sm opacity-90">Keberangkatan</p>
                        <p className="text-xl">{selectedRoute.departure}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-sm opacity-90">Tujuan</p>
                        <p className="text-xl">{selectedRoute.destination}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-sm opacity-90">Jam Keberangkatan</p>
                        <p className="text-xl">{selectedRoute.time}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                    <div className="flex items-start gap-3">
                      <Bus className="w-5 h-5 mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-sm opacity-90">Nomor Polisi Bus</p>
                        <p className="text-xl">{routeInfo.licensePlate}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                    <div className="flex items-start gap-3">
                      <CreditCard className="w-5 h-5 mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-sm opacity-90">Harga Tiket</p>
                        <p className="text-3xl">Rp {routeInfo.price.toLocaleString('id-ID')}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-xl p-8 h-full flex items-center justify-center">
                <div className="text-center text-gray-400">
                  <Bus className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p>Pilih rute dan jadwal untuk melihat informasi perjalanan</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
