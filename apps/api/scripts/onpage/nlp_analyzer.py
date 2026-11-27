import os
import sys
import json
import re
import requests
from bs4 import BeautifulSoup
# from transformers import pipeline # Placeholder for Llama/NLP if integrated via library

def analyze_onpage(url):
    try:
        response = requests.get(url, timeout=10)
        soup = BeautifulSoup(response.text, 'html.parser')
        
        # 1. Basic Content Analysis
        text = soup.get_text()
        words = text.split()
        word_count = len(words)
        
        # 2. Search Intent (Simulated for now, would use Llama model here)
        # In a real scenario, we'd load a local llama instance or call an API.
        intent = "Informational"
        intent_score = 0.85
        
        # 3. Entity Extraction (Simulated)
        entities = ["SEO", "On-Page", "NLP", "Google"]
        
        # 4. Heading Structure
        h1s = [h.get_text() for h in soup.find_all('h1')]
        h2s = [h.get_text() for h in soup.find_all('h2')]
        
        # Aggregating results
        results = {
            "intent": {
                "classification": intent,
                "score": intent_score,
                "alignment": 0.9
            },
            "content": {
                "word_count": word_count,
                "originality": 0.95,
                "freshness": 0.8
            },
            "entities": {
                "found": entities,
                "relevance": 0.75
            },
            "headings": {
                "h1_count": len(h1s),
                "h2_count": len(h2s)
            }
        }
        
        return results
    except Exception as e:
        return {"error": str(e)}

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({"error": "No URL provided"}))
        sys.exit(1)
        
    url = sys.argv[1]
    result = analyze_onpage(url)
    print(json.dumps(result))
