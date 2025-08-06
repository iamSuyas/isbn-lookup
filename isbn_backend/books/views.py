import requests
from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['GET'])
def get_book_info(request, isbn):
    print(f"Looking up ISBN: {isbn}")
    url = f"https://openlibrary.org/isbn/{isbn}.json"
    try:
      
        response = requests.get(url)
        response.raise_for_status()  
        data = response.json()
        # print(data)
        author_keys = [author['key'] for author in data.get('authors', [])]
        cleaned_keys = [key.replace('/authors/', '') for key in author_keys]
        print(cleaned_keys)
        author_names = get_author_names(cleaned_keys)
        return Response({
            "title": data.get("title"),
            "authors": author_names,
            "publish_date": data.get("publish_date"),
            "publishers": data.get("publishers", []),
            "isbn_10": data.get("isbn_10",[]),
            "isbn_13":data.get("isbn_13",[]),
        })
    except requests.exceptions.RequestException as e:
        print(f"Error fetching book: {str(e)}")
        return Response({"error": "Failed to fetch book data", "details": str(e)}, status=503)
    except Exception as e:
        print(f"Unexpected error: {str(e)}")
        return Response({"error": "Book not found or invalid ISBN", "details": str(e)}, status=404)


def get_author_names(author_keys):
    names = []
    for key in author_keys:
        try:
            res = requests.get(f'https://openlibrary.org/authors/{key}.json')
            res.raise_for_status()
            author_data = res.json()
            if author_name := author_data.get('name'):
                names.append(author_name)
        except requests.exceptions.RequestException as e:
            print(f"Error fetching author {key}: {str(e)}")
            continue
    return names