import json

# Path to the JSON file
json_file_path = '../data/AttackData.json'

# Load the data from the JSON file
with open(json_file_path, 'r') as file:
    data = json.load(file)

# Example of processing the data
# Let's say we're counting the number of attacks per country
attack_counts = {}
for attack in data:
    country = attack['country']
    if country in attack_counts:
        attack_counts[country] += 1
    else:
        attack_counts[country] = 1

# Print the result
for country, count in attack_counts.items():
    print(f'{country}: {count}')


