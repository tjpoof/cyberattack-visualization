import json

# Sample data, replace with your actual data
country_attacks = {
France: 212
United States of America: 5148   ## why so many errors i cry
Russian Federation: 277
Israel: 139
Sweden: 46
Mexico: 65
Venezuela (Bolivarian Republic of): 19
Brazil: 125
Czechia: 41
Canada: 284
Denmark: 24
Undetermined: 307
Belarus: 25
United Kingdom of Great Britain and Northern Ireland: 632 ## 2 different locations
Japan: 126
Italy: 242
Serbia: 2
Norway: 34
Spain: 82
Colombia: 20
Cuba: 1
Moldova (the Republic of): 6
India: 282
Iran (Islamic Republic of): 46
Poland: 35
Estonia: 11
Malaysia: 45
Viet Nam: 15
United Arab Emirates: 22
Portugal: 16
Australia: 207
https://www.hackread.com/russian-killnet-hackers-fbi-agents/: 1 ## like wut
New Zealand: 58
Ukraine: 204
Switzerland: 54
Barbados: 3
Germany: 193
Belgium: 53
Argentina: 29
China: 151
Romania: 17
Holy See: 2
Maldives: 2
Kuwait: 7
Trinidad and Tobago: 4 ## Y
Guadeloupe: 1
Netherlands: 76
Bonaire, Sint Eustatius and Saba: 1 ## i hate this
Togo: 5
Saudi Arabia: 56
Turkey: 53
Vanuatu: 1
Hungary: 12
Bahrain: 9
Costa Rica: 13
Myanmar: 8
Philippines: 55
Taiwan (Province of China): 53
Chile: 24
Peru: 6
Paraguay: 3
Slovakia: 16
Finland: 19
Ecuador: 11
Bahamas: 3
Uruguay: 1
Bulgaria: 10
Singapore: 56
Thailand: 52
South Africa: 52
Cayman Islands: 3
Ireland: 37
Ghana: 4
El Salvador: 2
Guatemala: 8
Latvia: 10
Indonesia: 28
Bosnia and Herzegovina: 2 ## pls help
Albania: 6
Austria: 28
Montenegro: 5
Bolivia (Plurinational State of): 2
Dominican Republic: 3
Pakistan: 78
Greece: 24
American Samoa: 1
Kiribati: 2
Luxembourg: 6
Korea (the Republic of): 51
Lithuania: 22
Bangladesh: 15
Greenland: 1
Zambia: 1
Jordan: 8
Nauru: 1
Gibraltar: 2
French Guiana: 1
Lebanon: 7
Qatar: 6
Croatia: 5
Hong Kong: 1
Kazakhstan: 4
Slovenia: 4
Korea (the Democratic Peoples Republic of): 3
Andorra: 1
Angola: 31
Jamaica: 2
Papua New Guinea: 1
Afghanistan: 19
Kenya: 14
Georgia: 7
Fiji: 2
Sri Lanka: 8
Egypt: 22
Oman: 4
Mongolia: 4
Nepal: 15
Cabo Verde: 1
Uganda: 3
Malta: 10
Seychelles: 2
Cyprus: 5
Republic of North Macedonia: 1
Algeria: 2
Armenia: 56
Rwanda: 2
Iraq: 2
Sierra Leone: 1
Cambodia: 22
Ethiopia: 1
Isle of Man: 2
Uzbekistan: 5
Panama: 10
Morocco: 8
Turkmenistan: 14
Liechtenstein: 2
Nigeria: 12
Yemen: 1
Zimbabwe: 6
Gabon: 1
Antarctica: 1
Syrian Arab Republic: 10
Bermuda: 2
Monaco: 2
Mali: 1
Libya: 1
Malawi: 1
Azerbaijan: 22
Tunisia: 1
Tanzania, United Republic of: 1
Senegal: 1
Iceland: 1
Lao Peoples Democratic Republic: 2
Namibia: 2
Guam: 2
Palau: 1
Tajikistan: 1
    # ## might not be all
}


country_coordinates = {
    "France": (46.2276, 2.2137),
    "United States of America": (37.0902, -95.7129),
    "Russian Federation": (61.5240, 105.3188),
    "Israel": (31.0461, 34.8516),
    "Sweden": (60.1282, 18.6435),
    "Mexico": (23.6345, -102.5528),
    "Venezuela (Bolivarian Republic of)": (6.4238, -66.5897),
    "Brazil": (-14.2350, -51.9253),
    "Czechia": (49.817492, 15.472962),
    "Canada": (56.1304, -106.3468),
    "Denmark": (56.2639, 9.5018),
    "Belarus": (53.7098, 27.9534),
    "United Kingdom of Great Britain and Northern Ireland": (55.3781, -3.4360),
    "Japan": (36.2048, 138.2529),
    "Italy": (41.8719, 12.5674),
    "Norway": (60.4720, 8.4689),
    "Spain": (40.4637, -3.7492),
    "Colombia": (4.5709, -74.2973),
    "India": (20.5937, 78.9629),
    "Iran (Islamic Republic of)": (32.4279, 53.6880),
    "Poland": (51.9194, 19.1451),
    "Malaysia": (4.2105, 101.9758),
    "Viet Nam": (14.0583, 108.2772),
    "United Arab Emirates": (23.4241, 53.8478),
    "Australia": (-25.2744, 133.7751),
    "New Zealand": (-40.900557, 174.885971),
    "Ukraine": (48.3794, 31.1656),
    "Switzerland": (46.8182, 8.2275),
    "Germany": (51.1657, 10.4515),
    "Belgium": (50.5039, 4.4699),
    "Argentina": (-38.4161, -63.6167),
    "China": (35.8617, 104.1954),
    "Saudi Arabia": (23.8859, 45.0792),
    "Philippines": (12.8797, 121.7740),
    "Chile": (-35.6751, -71.5420),
    "South Africa": (-30.5595, 22.9375),
    "Egypt": (26.8206, 30.8025),
    "Netherlands": (52.1326, 5.2913),
    "Thailand": (15.8700, 100.9925),
    "Turkey": (38.9637, 35.2433),
    "South Korea": (35.9078, 127.7669),
    "Pakistan": (30.3753, 69.3451),
    "Bangladesh": (23.6850, 90.3563),
    "Nigeria": (9.081999, 8.6753),
    "Indonesia": (-0.7893, 113.9213),
    "Kenya": (-0.0236, 37.9062),
    "Ghana": (7.9465, -1.0232),
    "Peru": (-9.189967, -75.0152),
    "Kazakhstan": (48.0196, 66.9237),
    "Mongolia": (46.8625, 103.8467)
    
}
## might not be all

# Sample structure for a GeoJSON FeatureCollection
geojson = {
    "type": "FeatureCollection",
    "features": []
}

# Define a function to determine color based on the number of attacks
def get_color(attacks):
    if attacks > 1000:
        return '#800026'  # Dark red
    elif attacks > 500:
        return '#BD0026'  # Red
    elif attacks > 100:
        return '#E31A1C'  # Bright red
    elif attacks > 50:
        return '#FC4E2A'  # Orange red
    elif attacks > 20:
        return '#FD8D3C'  # Orange
    elif attacks > 10:
        return '#FEB24C'  # Light orange
    else:
        return '#FED976'  # Yellow

# Generate GeoJSON features using the coordinates and colors
for country, attacks in country_attacks.items():
    coordinates = country_coordinates.get(country, (0, 0))  # Default coordinates if not found
    color = get_color(attacks)  # Get color based on the number of attacks
    
    feature = {
        "type": "Feature",
        "properties": {
            "country": country,
            "attacks": attacks,
            "fill": color  # Use the determined color for visualization
        },
        "geometry": {
            "type": "Point",
            "coordinates": coordinates
        }
    }
    geojson['features'].append(feature)

# Save the GeoJSON to a file
with open('attack_data.geojson', 'w') as f:
    json.dump(geojson, f, indent=4)

print("GeoJSON file created successfully!")
