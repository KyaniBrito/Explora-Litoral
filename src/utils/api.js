import { POINTS_API_URL } from "./constants";

function checkResponse(response) {
  if (!response.ok) {
    return Promise.reject(`Erro: ${response.status}`);
  }

  return response.json();
}

function getPoints() {
  return fetch(POINTS_API_URL).then(checkResponse);
}

export { getPoints };
