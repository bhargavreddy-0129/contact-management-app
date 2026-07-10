import { useQuery } from '@tanstack/react-query'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

import icon from 'leaflet/dist/images/marker-icon.png'
import icon2x from 'leaflet/dist/images/marker-icon-2x.png'
import shadow from 'leaflet/dist/images/marker-shadow.png'

delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl
L.Icon.Default.mergeOptions({ iconUrl: icon, iconRetinaUrl: icon2x, shadowUrl: shadow })

interface Country {
  country: string
  cases: number
  deaths: number
  recovered: number
  active: number
  countryInfo: {
    lat: number
    long: number
    flag: string
  }
}

async function fetchCountryData(): Promise<Country[]> {
  const res = await fetch('https://disease.sh/v3/covid-19/countries')
  if (!res.ok) throw new Error('Failed to load country data')
  return res.json() as Promise<Country[]>
}

function Maps() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['covid-countries'],
    queryFn: fetchCountryData,
    staleTime: 10 * 60 * 1000,
  })

  if (isLoading) {
    return (
      <div className = "flex justify-center items-center h-64">
        <p className = "text-gray-400 text-sm">Loading map data...</p>
      </div>
    )
  }

  if (isError || !data) {
    return (
      <div className = "flex justify-center items-center h-64">
        <p className = "text-red-400 text-sm">Could not load map data. Please try again.</p>
      </div>
    )
  }

  return (
    <div>
      <h1 className = "text-2xl font-bold text-gray-800 mb-2">Maps</h1>
      <p className = "text-sm text-gray-500 mb-6">Click any marker to see COVID-19 stats for that country</p>

      <div className = "rounded-xl overflow-hidden border border-gray-200" style = {{ height: '520px' }}>
        <MapContainer
          center = {[20, 10]}
          zoom = {2}
          scrollWheelZoom
          style = {{ height: '100%', width: '100%' }}
        >
          <TileLayer
            url = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution = '&copy; <a href = "https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />

          {data.map(country => {
            const { lat, long, flag } = country.countryInfo

            if (lat == null || long == null) return null

            return (
              <Marker key = {country.country} position = {[lat, long]}>
                <Popup minWidth = {170}>
                  <div style = {{ fontSize: 13, lineHeight: 1.6 }}>
                    <div style = {{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                      <img src = {flag} alt = "" style = {{ width: 22, height: 14, objectFit: 'cover', borderRadius: 2 }} />
                      <strong>{country.country}</strong>
                    </div>
                    <div>Cases: <strong style = {{ color: '#3b82f6' }}>{country.cases.toLocaleString()}</strong></div>
                    <div>Active: <strong style = {{ color: '#f59e0b' }}>{country.active.toLocaleString()}</strong></div>
                    <div>Recovered: <strong style = {{ color: '#22c55e' }}>{country.recovered.toLocaleString()}</strong></div>
                    <div>Deaths: <strong style = {{ color: '#ef4444' }}>{country.deaths.toLocaleString()}</strong></div>
                  </div>
                </Popup>
              </Marker>
            )
          })}
        </MapContainer>
      </div>
    </div>
  )
}

export default Maps
