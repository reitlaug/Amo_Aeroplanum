import { gql } from '@apollo/client';

export const GET_PLANES = gql`
  query GetPlanes {
    getPlanes {
      id
      name
      description
      imageUrl
    }
  }
`;

export const GET_ANALYTICS = gql`
  query GetAnalytics {
    getAnalytics {
      totalLikes
      lastLikedPlane
      uniquePlanesLiked
    }
  }
`;

export const ANALYTICS_SUBSCRIPTION = gql`
  subscription AnalyticsUpdated {
    analyticsUpdated {
      totalLikes
      lastLikedPlane
      uniquePlanesLiked
    }
  }
`;

export const RANKING_SUBSCRIPTION = gql`
  subscription RankingUpdated {
    rankingUpdated {
      planeId
      name
      score
    }
  }
`;

export const LIKE_PLANE = gql`
  mutation LikePlane($planeId: Int!) {
    likePlane(planeId: $planeId) {
      success
      message
    }
  }
`;

export const GET_RANKING = gql`
  query GetTopPlanes {
    getTopPlanes {
      planeId
      name
      score
    }
  }
`;

export const GET_FLIGHTS = gql`
  query GetFlights {
    getFlights {
      flightIata
      airline
      departureAirport
      arrivalAirport
      status
      latitude
      longitude
      aircraft
    }
  }
`;