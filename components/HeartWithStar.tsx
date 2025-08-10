import React, { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, ClipPath, Defs, G, Path, Rect } from 'react-native-svg';

interface HeartWithStarProps {
  index: number;
}

export default function HeartWithStar({ index }: HeartWithStarProps) {
  const [isFilled, setIsFilled] = useState(false);
  const [isStarVisible, setIsStarVisible] = useState(false);
  const [isStarClicked, setIsStarClicked] = useState(false);
  const lastTapRef = useRef<number>(0);
  const starTimerRef = useRef<number | null>(null);
  const bounceAnim = useRef(new Animated.Value(1)).current;
  const starBounceAnim = useRef(new Animated.Value(1)).current;
  const starSlideAnim = useRef(new Animated.Value(-8)).current;
  const heartShakeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isFilled && !isStarVisible) {
      setIsStarVisible(true);
      
      Animated.parallel([
        Animated.timing(starSlideAnim, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.sequence([
          Animated.timing(starBounceAnim, {
            toValue: 1.15,
            duration: 125,
            useNativeDriver: true,
          }),
          Animated.timing(starBounceAnim, {
            toValue: 1,
            duration: 125,
            useNativeDriver: true,
          }),
        ])
      ]).start();
      
      if (starTimerRef.current) {
        clearTimeout(starTimerRef.current);
      }
      
      starTimerRef.current = setTimeout(() => {
        setIsStarVisible(false);
        starTimerRef.current = null;
      }, 3000);
    }

    return () => {
      if (starTimerRef.current) {
        clearTimeout(starTimerRef.current);
      }
    };
  }, [isFilled]);

  useEffect(() => {
    if (!isFilled) {
      setIsStarVisible(false);
      setIsStarClicked(false);
      
      starSlideAnim.setValue(-8);
      
      if (starTimerRef.current) {
        clearTimeout(starTimerRef.current);
        starTimerRef.current = null;
      }
    }
  }, [isFilled]);

  const handleHeartPress = () => {
    const now = Date.now();
    const DOUBLE_PRESS_DELAY = 300;
    
    if (lastTapRef.current && (now - lastTapRef.current) < DOUBLE_PRESS_DELAY) {
      const newFilledState = !isFilled;
      setIsFilled(newFilledState);
      
      if (!newFilledState) {
        Animated.sequence([
          Animated.timing(heartShakeAnim, {
            toValue: -8,
            duration: 80,
            useNativeDriver: true,
          }),
          Animated.timing(heartShakeAnim, {
            toValue: 8,
            duration: 80,
            useNativeDriver: true,
          }),
          Animated.timing(heartShakeAnim, {
            toValue: -6,
            duration: 80,
            useNativeDriver: true,
          }),
          Animated.timing(heartShakeAnim, {
            toValue: 6,
            duration: 80,
            useNativeDriver: true,
          }),
          Animated.timing(heartShakeAnim, {
            toValue: -3,
            duration: 80,
            useNativeDriver: true,
          }),
          Animated.timing(heartShakeAnim, {
            toValue: 0,
            duration: 80,
            useNativeDriver: true,
          }),
        ]).start();
      }
      
      lastTapRef.current = 0;
    } else {
      if (!isFilled) {
        setIsFilled(true);
        
        Animated.sequence([
          Animated.timing(bounceAnim, {
            toValue: 1.15,
            duration: 120,
            useNativeDriver: true,
          }),
          Animated.timing(bounceAnim, {
            toValue: 0.95,
            duration: 120,
            useNativeDriver: true,
          }),
          Animated.timing(bounceAnim, {
            toValue: 1.05,
            duration: 120,
            useNativeDriver: true,
          }),
          Animated.timing(bounceAnim, {
            toValue: 1,
            duration: 120,
            useNativeDriver: true,
          }),
        ]).start();
      }
      lastTapRef.current = now;
    }
  };

  const handleStarClick = () => {
    setIsStarClicked(true);
    
    Animated.sequence([
      Animated.timing(starBounceAnim, {
        toValue: 1.1,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(starBounceAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <View style={styles.heartRow}>
      {isStarVisible && (
        <Animated.View style={[
          styles.starContainer,
          {
            transform: [
              { translateX: starSlideAnim },
              { scale: starBounceAnim }
            ]
          }
        ]}>
          <Pressable onPress={handleStarClick}>
            <View style={styles.starBackground}>
              <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <Path
                  d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                  fill={isStarClicked ? "#71e89b" : "none"}
                  stroke="#1AB570"
                  strokeWidth="2.5"
                />
              </Svg>
              <Text style={styles.starLabel}>Clients</Text>
            </View>
          </Pressable>
        </Animated.View>
      )}
      
      <Pressable onPress={handleHeartPress}>
        <View style={styles.heartContainer}>
          <Animated.View style={{ 
            transform: [
              { scale: bounceAnim },
              { translateX: heartShakeAnim }
            ] 
          }}>
            <Svg
              width="48"
              height="48"
              viewBox="0 0 32 32"
              fill="none"
              style={[styles.heart, isFilled && styles.filledHeart]}
            >
              <Circle cx="16" cy="16" r="16" fill="white" />
              <Circle
                cx="16"
                cy="16"
                r="15.5"
                stroke={isFilled ? "#bbe9d4" : "#C4C4C4"}
                strokeOpacity="0.3"
                strokeWidth={2}
              />
              <G clipPath="url(#clip0_1235_46)">
                <Path
                  d="M22.63 10.4574C22.2469 10.0742 21.7921 9.77017 21.2915 9.56275C20.7909 9.35533 20.2544 9.24857 19.7125 9.24857C19.1706 9.24857 18.6341 9.35533 18.1335 9.56275C17.6329 9.77017 17.1781 10.0742 16.795 10.4574L16 11.2524L15.205 10.4574C14.4312 9.68367 13.3818 9.24897 12.2875 9.24897C11.1932 9.24897 10.1438 9.68367 9.37001 10.4574C8.59624 11.2312 8.16154 12.2807 8.16154 13.3749C8.16154 14.4692 8.59624 15.5187 9.37001 16.2924L10.165 17.0874L16 22.9224L21.835 17.0874L22.63 16.2924C23.0133 15.9094 23.3173 15.4545 23.5247 14.954C23.7321 14.4534 23.8389 13.9168 23.8389 13.3749C23.8389 12.8331 23.7321 12.2965 23.5247 11.7959C23.3173 11.2953 23.0133 10.8405 22.63 10.4574Z"
                  stroke="#1AB570"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill={isFilled ? "#71e89b" : "none"}
                />
              </G>
              <Defs>
                <ClipPath id="clip0_1235_46">
                  <Rect
                    width="18"
                    height="18"
                    fill="white"
                    transform="translate(7 6.99994)"
                  />
                </ClipPath>
              </Defs>
            </Svg>
          </Animated.View>
          
          {isStarClicked && !isStarVisible && (
            <View style={styles.smallStarContainer}>
              <Svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <Path
                  d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                  fill="#71e89b"
                  stroke="#1AB570"
                  strokeWidth="1.5"
                />
              </Svg>
            </View>
          )}
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  heartRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6,
  },
  heartContainer: {
    position: 'relative',
  },
  heart: {
    marginVertical: 6,
  },
  filledHeart: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  starContainer: {
    marginRight: 6,
    alignItems: 'center',
  },
  starLabel: {
    marginTop: 2,
    fontSize: 10,
    color: '#000',
    fontWeight: 'bold',
  },
  starBackground: {
    backgroundColor: '#D5FCDB',
    borderRadius: '50%',
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  smallStarContainer: {
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
});
