import React from "react";
import { Zap, Skull, Shield, Crown } from "lucide-react";
import { ShopItem, SocialPost } from "../types";

export const MOCK_POSTS: SocialPost[] = [
  {
    id: "1",
    author: "NeonSamurai",
    content:
      "I just completed the protocol of the 5AM for 30 days in a row. My concentration is laser.",
    timestamp: "2 hours ago",
    likes: 42,
    isSystem: false,
  },
  {
    id: "2",
    author: "System",
    content: "The user @GhostWalker has ascended to the Rank: Adept.",
    timestamp: "4 hours ago",
    likes: 128,
    isSystem: true,
  },
  {
    id: "3",
    author: "CyberMonk",
    content:
      "I sacrificed 4 hours of gaming for programming. The flow of essence is real.",
    timestamp: "6 hours ago",
    likes: 15,
    isSystem: false,
  },
];
