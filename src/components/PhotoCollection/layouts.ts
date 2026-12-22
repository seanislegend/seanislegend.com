import {type PhotoBlock} from '@/types/photo-blocks';

export const layouts: Record<string, PhotoBlock[]> = {
    'adnams-brewery-southwold': [
        {layout: 'LandscapeTwoBigFourSmall', photos: [0, 1, 2, 3, 4, 5]},
        {layout: 'ContentSection', sections: [1]},
        {layout: 'ThreeInARow', photos: [11, 6, 12]},
        {layout: 'ThreeInARow', photos: [9, 14, 13]},
        {layout: 'ContentSection', sections: [0]}
    ],
    'at-the-seaside': [
        {layout: 'LandscapeOneBigTwoMedium', photos: [1, 2, 0], props: {reverse: true}},
        {layout: 'FourInARow', photos: [6, 7, 8, 9]},
        {layout: 'ThreeInARow', photos: [3, 4, 5]}
    ],
    'capreolus-distillery-eau-de-vie': [
        {layout: 'LandscapeTwoBigFourSmall', photos: [31, 14, 19, 9, 29, 18]},
        {layout: 'Spacer'},
        {layout: 'ThreeInARow', photos: [10, 34, 0]},
        {layout: 'Spacer'},
        {layout: 'OnePortraitTwoLandscape', photos: [5, 8, 3]},
        {layout: 'Spacer'},
        {layout: 'OnePortraitTwoLandscape', photos: [16, 32, 30]},
        {layout: 'Spacer'},
        {layout: 'LandscapeOneBigTwoMedium', photos: [20, 26, 25], props: {reverse: true}},
        {layout: 'Spacer'},
        {layout: 'LandscapeOneBigTwoMedium', photos: [7, 2, 21]},
        {layout: 'ThreeInARow', photos: [22, 39, 27]},
        {layout: 'Spacer'},
        {layout: 'ThreeInARow', photos: [13, 37, 11]},
        {layout: 'Spacer'},
        {layout: 'OnePortraitTwoTopAndBottomLandscape', photos: [6, 15, 33]},
        {layout: 'Spacer'},
        {layout: 'LandscapeOneBigTwoMedium', photos: [24, 4, 23]}
    ],
    'cask-ale-culture-the-fat-cat': [
        {layout: 'LandscapeTwoBigFourSmall', photos: [3, 0, 38, 15, 29, 5]},
        {layout: 'Spacer'},
        {layout: 'TwoInARow', photos: [32, 43]},
        {layout: 'Spacer'},
        {layout: 'ThreeInARow', photos: [13, 42, 40]},
        {layout: 'TwoInARowWithPadding', photos: [14, 31]},
        {layout: 'ThreeInARow', photos: [12, 30, 45]},
        {layout: 'Spacer'},
        {layout: 'ThreeInARow', photos: [28, 24, 27]},
        {layout: 'ThreeInARow', photos: [10, 34, 2]},
        {layout: 'ContentSection', sections: [0]},
        {layout: 'TwoInARow', photos: [11, 44]},
        {layout: 'FourInARow', photos: [16, 17, 22, 36]},
        {layout: 'Spacer'},
        {layout: 'FourInARow', photos: [39, 33, 41, 7]},
        {layout: 'ContentSection', sections: [1]}
    ],
    'chiltern-brewery-pub-aylesbury': [
        {layout: 'LandscapeOneBigTwoMedium', photos: [2, 43, 16]},
        {layout: 'Spacer'},
        {layout: 'TwoInARow', photos: [17, 7]},
        {layout: 'OnePortraitTwoLandscape', photos: [34, 28, 14]},
        {layout: 'Spacer'},
        {layout: 'LandscapeTwoBigFourSmall', photos: [20, 30, 27, 10, 24, 25]},
        {layout: 'Spacer'},
        {layout: 'TwoInARow', photos: [40, 38]},
        {layout: 'ContentSection', sections: [0]},
        {layout: 'ThreeInARow', photos: [4, 15, 9]},
        {layout: 'ThreeInARowWithPadding', photos: [12, 22, 19]},
        {layout: 'ThreeInARow', photos: [33, 29, 1]},
        {layout: 'Spacer'},
        {layout: 'ContentSection', sections: [1]}
    ],
    'hebden-bridge-craft-beer': [
        {layout: 'TwoInARow', photos: [63, 17]},
        {layout: 'Spacer'},
        {layout: 'LandscapeTwoBigFourSmall', photos: [0, 61, 27, 8, 4, 46]},
        {layout: 'Spacer'},
        {layout: 'OnePortraitTwoTopAndBottomLandscape', photos: [34, 65, 67]},
        {layout: 'ThreeInARow', photos: [54, 14, 23]},
        {layout: 'ContentSection', sections: [0]},
        {layout: 'ThreeInARow', photos: [3, 20, 21]},
        {layout: 'ThreeInARowWithPadding', photos: [9, 19, 18]},
        {layout: 'TwoInARow', photos: [36, 38]},
        {layout: 'OnePortraitTwoTopAndBottomLandscape', photos: [48, 68, 53]},
        {layout: 'ThreeInARow', photos: [62, 64, 69]},
        {layout: 'Spacer'},
        {layout: 'TwoInARow', photos: [56, 43]},
        {layout: 'Spacer'},
        {layout: 'FourInARow', photos: [55, 40, 32, 12]},
        {
            layout: 'OnePortraitOneLandscapeMediumFourLandscapeSmall',
            photos: [35, 24, 51, 2, 70, 16]
        },
        {layout: 'Spacer'},
        {layout: 'TwoInARow', photos: [42, 13]},
        {layout: 'ContentSection', sections: [1]}
    ],
    'craft-beer-channel-love-and-beer-festival': [
        {layout: 'LandscapeTwoBigFourSmall', photos: [22, 11, 1, 46, 6, 30]},
        {layout: 'Spacer'},
        {layout: 'TwoInARow', photos: [3, 34]},
        {layout: 'ThreeInARowWithPadding', photos: [17, 10, 26]},
        {layout: 'SixInARow', photos: [44, 50, 24, 25, 13, 39]},
        {layout: 'ContentSection', sections: [0]},
        {layout: 'LandscapeTwoBigFourSmall', photos: [36, 41, 43, 49, 19, 18]},
        {layout: 'ThreeInARow', photos: [21, 7, 12]},
        {layout: 'Spacer'},
        {layout: 'FourInARow', photos: [32, 47, 40, 48]},
        {layout: 'FourInARow', photos: [5, 28, 8, 9]}
    ],
    'dark-star-gales-prize-old-ale': [
        {layout: 'LandscapeTwoBigTwoSmall', photos: [0, 3, 2, 10]},
        {layout: 'TwoInARowWithPadding', photos: [9, 14]},
        {layout: 'ContentSection', sections: [0]},
        {layout: 'ThreeInARow', photos: [7, 5, 4]},
        {layout: 'OnePortraitTwoTopAndBottomLandscape', photos: [11, 6, 12]},
        {layout: 'ContentSection', sections: [1]}
    ],
    'david-bruce-a-life-in-beer': [
        {layout: 'TwoInARow', photos: [8, 0]},
        {layout: 'OnePortraitTwoTopAndBottomLandscape', photos: [4, 10, 5]},
        {layout: 'SixInARow', photos: [9, 14, 11, 20, 19, 21]},
        {layout: 'ContentSection', sections: [0]},
        {layout: 'FourInARow', photos: [6, 7, 12, 15]},
        {layout: 'ThreeInARow', photos: [16, 17, 18]},
        {layout: 'ContentSection', sections: [1]}
    ],
    // e2e tests
    'example-collection-2': [
        {layout: 'FourInARow', photos: [0, 0, 0, 0]},
        {layout: 'LandscapeOneBigTwoMedium', photos: [0, 0, 0]},
        {layout: 'LandscapeTwoBigFourSmall', photos: [0, 0, 0, 0, 0, 0]},
        {layout: 'LandscapeTwoBigTwoMediumFourSmall', photos: [0, 0, 0, 0, 0, 0, 0, 0]},
        {layout: 'LandscapeTwoBigTwoSmall', photos: [0, 0, 0, 0]},
        {layout: 'OneLandScapeTwoPortrait', photos: [0, 0, 0]},
        {layout: 'OnePortraitOneLandscapeMediumFourLandscapeSmall', photos: [0, 0, 0, 0, 0, 0]},
        {layout: 'OnePortraitOneLandscapeMediumTwoLandscapeSmall', photos: [0, 0, 0, 0]},
        {layout: 'OnePortraitTwoLandscape', photos: [0, 0, 0]},
        {layout: 'OnePortraitTwoLandscapeMediumTwoLandscapeSmall', photos: [0, 0, 0, 0, 0]},
        {layout: 'OnePortraitTwoTopAndBottomLandscape', photos: [0, 0, 0]},
        {layout: 'SixInARow', photos: [0, 0, 0, 0, 0, 0]},
        {layout: 'ThreeInARow', photos: [0, 0, 0]},
        {layout: 'ThreeInARowWithPadding', photos: [0, 0, 0]},
        {layout: 'TwoInARow', photos: [0, 0]},
        {layout: 'TwoInARowWithPadding', photos: [0, 0]},
        {layout: 'TwoPortraitOneLandscapeWithPadding', photos: [0, 0, 0]},
        {layout: 'ContentSection', sections: [0]}
    ],
    'euros-final-2024': [
        {layout: 'LandscapeTwoBigFourSmall', photos: [0, 6, 2, 4, 19, 20]},
        {
            layout: 'LandscapeTwoBigFourSmall',
            photos: [22, 3, 7, 8, 9, 11],
            props: {reverse: true}
        },
        {layout: 'Spacer'},
        {layout: 'ThreeInARow', photos: [23, 21, 18]},
        {layout: 'FourInARow', photos: [5, 10, 24, 16]},
        {layout: 'Spacer'},
        {layout: 'ThreeInARow', photos: [13, 15, 14]}
    ],
    'exploring-new-york': [
        {layout: 'ThreeInARow', photos: [38, 29, 39]},
        {layout: 'TwoInARow', photos: [46, 43]},
        {layout: 'TwoInARow', photos: [57, 58]},
        {layout: 'Spacer'},
        {layout: 'ThreeInARow', photos: [47, 62, 49]},
        {layout: 'ThreeInARow', photos: [0, 20, 1]},
        {layout: 'Spacer'},
        {layout: 'FourInARow', photos: [13, 11, 27, 65]},
        {layout: 'Spacer'},
        {layout: 'TwoInARow', photos: [30, 31]},
        {layout: 'ThreeInARow', photos: [54, 56, 59]},
        {layout: 'FourInARow', photos: [50, 53, 51, 48]},
        {layout: 'Spacer'},
        {layout: 'ThreeInARow', photos: [5, 6, 25]},
        {layout: 'FourInARow', photos: [32, 34, 35, 61]},
        {layout: 'LandscapeTwoBigFourSmall', photos: [7, 10, 2, 3, 21, 15]},
        {layout: 'Spacer'},
        {layout: 'FourInARow', photos: [60, 42, 40, 37]},
        {layout: 'ThreeInARow', photos: [45, 44, 48]},
        {layout: 'SixInARow', photos: [67, 66, 63, 17, 22, 24]}
    ],
    'good-beer-hunting-b-roll': [{layout: 'LandscapeTwoBigFourSmall', photos: [1, 2, 3, 4, 8, 5]}],
    'green-hop-beer': [
        {
            theme: 'olive-green',
            id: 'harvest',
            items: [
                {layout: 'ContentSection', sections: ['hop-section-intro']},
                {
                    layout: 'ThreeInARow',
                    photos: [127, 128, 55]
                },
                {layout: 'TwoPortraitOneLandscapeWithPadding', photos: [129, 112, 146]},
                {layout: 'TwoInARow', photos: [125, 126]},
                {layout: 'TwoInARow', photos: [57, 4]},
                {layout: 'ContentSection', sections: ['hukins-green-hop-processing']},
                {layout: 'OneLandscapeTwoPortraitEachSide', photos: [144, 142, 1, 145, 141]},
                {layout: 'LandscapeOneBigTwoMedium', photos: [90, 86, 21]},
                {layout: 'ThreeInARow', photos: [120, 19, 108]},
                {layout: 'ContentSection', sections: ['hukins-green-hop-processing-2']},
                {layout: 'TwoInARow', photos: [13, 16]},
                {layout: 'CarouselPhotoBLock', photos: [34, 66, 101, 6, 12, 33, 47, 44]},
                {layout: 'ThreeInARow', photos: [52, 123, 22]},
                {layout: 'TwoInARow', photos: [58, 53]},
                {layout: 'ContentSection', sections: ['wbp-hop-pickers']},
                {layout: 'TwoInARow', photos: [83, 74]},
                {layout: 'CarouselPhotoBLock', photos: [109, 136, 107, 61, 106, 26]},
                {layout: 'LandscapeTwoBigFourSmall', photos: [56, 135, 153, 139, 138, 99]}
            ]
        },
        {
            theme: 'blue-grey',
            id: 'brew',
            items: [
                {layout: 'ContentSection', sections: ['brew-section-intro']},
                {layout: 'ContentSection', sections: ['fp-beer-recipe']},
                {layout: 'LandscapeOneBigTwoMedium', photos: [65, 84, 43], props: {reverse: true}},
                {layout: 'OnePortraitTwoLandscape', photos: [79, 49, 5], props: {reverse: true}},
                {layout: 'ContentSection', sections: ['pullquote-2']},
                {layout: 'FourInARow', photos: [147, 149, 41, 150], props: {reverse: true}},
                {layout: 'ContentSection', sections: ['beak-beer-recipe']},
                {layout: 'TwoInARow', photos: [15, 77]},
                {layout: 'OnePortraitTwoLandscape', photos: [89, 8, 11]},
                {
                    layout: 'TwoPortraitOneLandscapeWithPadding',
                    photos: [121, 91, 64],
                    props: {reverse: true}
                },
                {layout: 'ThreeInARow', photos: [20, 32, 46]},
                {layout: 'ContentSection', sections: ['pullquote-5']},
                {layout: 'TwoInARow', photos: [133, 62]},
                {layout: 'ContentSection', sections: ['ip-beer-recipe']},
                {layout: 'OnePortraitSmallTwoLandscapeMedium', photos: [92, 30, 94]},
                {layout: 'OnePortraitTwoTopAndBottomLandscape', photos: [31, 95, 97]},
                {layout: 'OneLandscapeOnePortrait', photos: [48, 148]},
                {layout: 'ContentSection', sections: ['pullquote-4']},
                {layout: 'TwoInARow', photos: [68, 80]},
                {layout: 'ContentSection', sections: ['wbp-beer-recipe']},
                {layout: 'ThreeInARow', photos: [75, 27, 82]},
                {layout: 'OnePortraitTwoTopAndBottomLandscape', photos: [93, 63, 42]}
            ]
        },
        {
            theme: 'amber-red',
            id: 'celebrate',
            items: [
                {layout: 'ContentSection', sections: ['beer-section-intro']},
                {
                    layout: 'OnePortraitOneLandscapeMediumFourLandscapeSmall',
                    photos: [54, 39, 78, 76, 60, 119],
                    props: {reverse: true}
                },
                {layout: 'Spacer'},
                {layout: 'TwoInARow', photos: [73, 45]},
                {layout: 'ContentSection', sections: ['green-hop-festivals']},
                {layout: 'OnePortraitTwoTopAndBottomLandscape', photos: [40, 96, 69]},
                {layout: 'ContentSection', sections: ['pullquote-3']},
                {layout: 'OneLandScapeTwoPortrait', photos: [87, 102, 110]},
                {layout: 'TwoPortraitTwoLandscape', photos: [88, 156, 154, 155]},
                {layout: 'ContentSection', sections: ['footer']}
            ]
        }
    ],
    'grilled-fish-abacha-barracks-abuja': [
        {layout: 'TwoInARow', photos: [16, 21]},
        {layout: 'LandscapeOneBigTwoMedium', photos: [1, 6, 8]},
        {layout: 'TwoInARowWithPadding', photos: [0, 13]},
        {layout: 'ThreeInARow', photos: [14, 15, 23]},
        {layout: 'TwoInARowWithPadding', photos: [20, 24]},
        {layout: 'FourInARow', photos: [2, 11, 18, 4]}
    ],
    'forty-hall-vineyard-enfield-london': [
        {layout: 'LandscapeOneBigTwoMedium', photos: [10, 16, 17]},
        {layout: 'Spacer'},
        {layout: 'ThreeInARowWithPadding', photos: [0, 18, 24]},
        {layout: 'Spacer'},
        {layout: 'ThreeInARow', photos: [8, 13, 14]},
        {layout: 'Spacer'},
        {layout: 'LandscapeOneBigTwoMedium', photos: [11, 7, 15]},
        {layout: 'LandscapeOneBigTwoMedium', photos: [20, 21, 22], props: {reverse: true}},
        {layout: 'Spacer'},
        {layout: 'ThreeInARowWithPadding', photos: [27, 30, 28]},
        {layout: 'Spacer'},
        {layout: 'FourInARow', photos: [25, 26, 32, 12]},
        {layout: 'Spacer'},
        {layout: 'TwoInARowWithPadding', photos: [19, 23]},
        {layout: 'Spacer'},
        {layout: 'TwoPortraitOneLandscapeWithPadding', photos: [1, 6, 5, 2]}
    ],
    home: [
        {layout: 'GreenHopFeaturedOneLandScapeTwoPortrait', photos: [56, 62, 8]},
        {layout: 'Spacer'},
        {layout: 'FourInARow', photos: [65, 51, 60, 6]},
        {layout: 'Spacer'},
        {layout: 'ThreeInARow', photos: [67, 58, 46]},
        {layout: 'TwoPortraitOneLandscapeWithPadding', photos: [41, 28, 26]},
        {layout: 'ThreeInARow', photos: [66, 64, 52]},
        {layout: 'Spacer'},
        {layout: 'FourInARow', photos: [72, 69, 71, 68]}
        // {layout: 'LandscapeTwoBigFourSmall', photos: [29, 16, 22, 13, 3, 0]}
    ],
    'hukins-hops-annual-hop-harvest': [
        {layout: 'LandscapeOneBigTwoMedium', photos: [0, 1, 8]},
        {layout: 'TwoInARow', photos: [4, 10]},
        {layout: 'Spacer'},
        {layout: 'ThreeInARow', photos: [3, 9, 7]},
        {layout: 'ThreeInARow', photos: [29, 28, 2]},
        {layout: 'ContentSection', sections: [0]},
        {layout: 'TwoInARowWithPadding', photos: [5, 6]},
        {layout: 'FourInARow', photos: [10, 12, 11, 13]},
        {layout: 'Spacer'},
        {layout: 'TwoPortraitOneLandscapeWithPadding', photos: [19, 25, 18]},
        {layout: 'Spacer'},
        {layout: 'FourInARow', photos: [14, 15, 16, 17]},
        {
            layout: 'OnePortraitOneLandscapeMediumFourLandscapeSmall',
            photos: [24, 30, 20, 21, 31, 23]
        },
        {layout: 'ContentSection', sections: [1]}
    ],
    'iceland-on-film': [
        {layout: 'ThreeInARow', photos: [3, 0, 4]},
        {layout: 'TwoInARowWithPadding', photos: [1, 2]},
        {layout: 'OnePortraitTwoLandscapeMediumTwoLandscapeSmall', photos: [10, 6, 7, 8, 9]},
        {layout: 'ThreeInARowWithPadding', photos: [20, 11, 21]},
        {layout: 'ThreeInARow', photos: [15, 17, 16]},
        {layout: 'OnePortraitTwoLandscape', photos: [12, 13, 14]},
        {layout: 'FourInARow', photos: [18, 19, 22, 24]}
    ],
    'jw-lees-harvest-ale': [
        {layout: 'LandscapeOneBigTwoMedium', photos: [0, 5, 4, 1, 2, 3]},
        {layout: 'TwoInARow', photos: [3, 4]},
        {layout: 'ThreeInARowWithPadding', photos: [14, 19, 16]},
        {layout: 'Spacer'},
        {layout: 'TwoInARow', photos: [17, 18]},
        {layout: 'ThreeInARowWithPadding', photos: [9, 10, 11]},
        {layout: 'TwoInARow', photos: [26, 27]},
        {layout: 'ContentSection', sections: [0]},
        {layout: 'LandscapeOneBigTwoMedium', photos: [12, 20, 13], props: {reverse: true}},
        {layout: 'ThreeInARowWithPadding', photos: [8, 6, 7]},
        {layout: 'Spacer'},
        {layout: 'LandscapeOneBigTwoMedium', photos: [21, 2, 24]},
        {layout: 'Spacer'},
        {layout: 'ThreeInARow', photos: [34, 33, 31]},
        {layout: 'FourInARow', photos: [28, 29, 30, 32]},
        {layout: 'ContentSection', sections: [1]}
    ],
    'loch-lomond': [
        {layout: 'LandscapeOneBigTwoMedium', photos: [0, 1, 2]},
        {layout: 'TwoInARow', photos: [4, 3]}
    ],
    'london-street-photography': [
        {layout: 'ThreeInARow', photos: [0, 1, 2]},
        {layout: 'FourInARow', photos: [34, 38, 32, 41]},
        {layout: 'LandscapeOneBigTwoMedium', photos: [48, 45, 54]},
        {layout: 'Spacer'},
        {layout: 'ThreeInARow', photos: [7, 8, 17]},
        {layout: 'Spacer'},
        {layout: 'ThreeInARowWith', photos: [31, 35, 30]},
        {layout: 'TwoInARow', photos: [53, 51]},
        {layout: 'FourInARow', photos: [46, 47, 50, 52]},
        {layout: 'Spacer'},
        {layout: 'FourInARow', photos: [5, 39, 20, 22]},
        {layout: 'ThreeInARowWithPadding', photos: [36, 33, 42]},
        {layout: 'ThreeInARow', photos: [13, 3, 21]},
        {layout: 'TwoPortraitOneLandscapeWithPadding', photos: [55, 15, 9]},
        {layout: 'FourInARow', photos: [28, 18, 24, 26]},
        {layout: 'Spacer'},
        {layout: 'ThreeInARow', photos: [12, 16, 11]}
    ],
    'macintosh-ales-stoke-newington-black-country-ales': [
        {layout: 'ThreeInARow', photos: [10, 11, 8]},
        {layout: 'TwoInARow', photos: [13, 0]},
        {layout: 'Spacer'},
        {layout: 'TwoPortraitOneLandscapeWithPadding', photos: [6, 14, 7]},
        {layout: 'Spacer'},
        {layout: 'FourInARow', photos: [4, 1, 2, 3]}
    ],
    'pellicle-magazine-issue-1-joy': [
        {layout: 'OnePortraitTwoLandscape', photos: [2, 1, 0]},
        {layout: 'ContentSection', sections: [0]},
        {layout: 'ThreeInARow', photos: [10, 7, 11]},
        {layout: 'Spacer'},
        {layout: 'TwoPortraitTwoLandscape', photos: [5, 8, 9, 4]},
        {layout: 'ContentSection', sections: [1]}
    ],
    porto: [
        {layout: 'LandscapeOneBigTwoMedium', photos: [3, 2, 0], props: {reverse: true}},
        {layout: 'TwoInARowWithPadding', photos: [4, 5]},
        {layout: 'FourInARow', photos: [6, 7, 8, 9]},
        {layout: 'OnePortraitTwoTopAndBottomLandscape', photos: [11, 13, 12]},
        {layout: 'FourInARow', photos: [15, 16, 19, 20]},
        {layout: 'ThreeInARowWithPadding', photos: [14, 18, 17]},
        {layout: 'LandscapeTwoBigFourSmall', photos: [22, 25, 27, 21, 23, 24]}
    ],
    'reviving-tradition-at-lacons-brewery': [
        {layout: 'LandscapeOneBigTwoMedium', photos: [0, 3, 8]},
        {layout: 'OnePortraitTwoTopAndBottomLandscape', photos: [3, 1, 37]},
        {layout: 'Spacer'},
        {layout: 'FourInARow', photos: [26, 20, 39, 45]},
        {layout: 'ThreeInARow', photos: [16, 17, 35]},
        {layout: 'Spacer'},
        {layout: 'TwoInARow', photos: [40, 24]},
        {layout: 'ContentSection', sections: [0]},
        {layout: 'LandscapeTwoBigFourSmall', photos: [4, 6, 28, 23, 33, 5]},
        {layout: 'Spacer'},
        {layout: 'ThreeInARowWithPadding', photos: [2, 38, 22]},
        {layout: 'FourInARow', photos: [30, 41, 12, 19]},
        {layout: 'TwoInARowWithPadding', photos: [43, 29]},
        {layout: 'Spacer'},
        {layout: 'TwoInARow', photos: [14, 15, 16, 17]},
        {layout: 'FourInARow', photos: [7, 21, 34, 27]},
        {layout: 'Spacer'},
        {layout: 'LandscapeOneBigTwoMedium', photos: [32, 44, 31], props: {reverse: true}},
        {layout: 'TwoPortraitOneLandscapeWithPadding', photos: [9, 11, 10]},
        {layout: 'FourInARow', photos: [18, 13, 25, 36]},
        {layout: 'ContentSection', sections: [1]}
    ],
    'sutton-arms-pub-clerkenwell': [
        {layout: 'LandscapeOneBigTwoMedium', photos: [21, 9, 11]},
        {layout: 'Spacer'},
        {layout: 'OnePortraitTwoLandscape', photos: [4, 16, 41]},
        {layout: 'Spacer'},
        {layout: 'ThreeInARow', photos: [10, 30, 7]},
        {layout: 'ThreeInARow', photos: [12, 34, 25]},
        {layout: 'Spacer'},
        {layout: 'LandscapeOneBigTwoMedium', photos: [36, 32, 28]},
        {layout: 'FourInARow', photos: [1, 8, 17, 23]},
        {layout: 'Spacer'},
        {layout: 'OnePortraitTwoTopAndBottomLandscape', photos: [38, 37, 39]},
        {layout: 'Spacer'},
        // {layout: 'ContentSection', sections: [0]},
        {layout: 'LandscapeTwoBigFourSmall', photos: [22, 19, 31, 5, 29, 24]},
        {layout: 'Spacer'},
        {layout: 'ThreeInARow', photos: [26, 14, 35]},
        {layout: 'ContentSection', sections: [1]}
    ],
    'travelling-across-india': [
        {layout: 'LandscapeOneBigTwoMedium', photos: [0, 1, 2]},
        {layout: 'TwoInARowWithPadding', photos: [3, 8]},
        {layout: 'FourInARow', photos: [5, 6, 7, 21]},
        {layout: 'ThreeInARow', photos: [4, 10, 11]},
        {layout: 'TwoInARow', photos: [32, 33]},
        {layout: 'TwoInARowWithPadding', photos: [12, 34]},
        {layout: 'TwoInARow', photos: [18, 13]},
        {layout: 'TwoInARowWithPadding', photos: [23, 24]},
        {layout: 'TwoInARow', photos: [27, 19]},
        {layout: 'ThreeInARow', photos: [17, 29, 36]}
    ],
    'tynt-meadow-trappist-ale': [
        {layout: 'LandscapeOneBigTwoMedium', photos: [1, 38, 26]},
        {layout: 'TwoInARow', photos: [16, 79]},
        {layout: 'Spacer'},
        {layout: 'TwoPortraitTwoLandscape', photos: [4, 5, 0, 3]},
        {layout: 'Spacer'},
        {layout: 'LandscapeOneBigTwoMedium', photos: [76, 63, 51]},
        {layout: 'Spacer'},
        {layout: 'ThreeInARow', photos: [74, 30, 71]},
        {layout: 'ThreeInARow', photos: [56, 62, 40]},
        {layout: 'Spacer'},
        {layout: 'ThreeInARow', photos: [14, 2, 6]},
        {layout: 'ThreeInARow', photos: [41, 36, 43]},
        {layout: 'Spacer'},
        {layout: 'LandscapeTwoBigFourSmall', photos: [59, 83, 45, 49, 75, 78]},
        {layout: 'Spacer'},
        {layout: 'ThreeInARow', photos: [9, 11, 12]},
        {layout: 'ThreeInARow', photos: [72, 81, 53]},
        {layout: 'Spacer'},
        {layout: 'TwoInARowWithPadding', photos: [21, 48]},
        {layout: 'OnePortraitTwoTopAndBottomLandscape', photos: [19, 37, 60]},
        {layout: 'Spacer'},
        {layout: 'ThreeInARow', photos: [55, 70, 61]}
    ],
    'uppers-and-downers-coffee-and-beer-festival': [
        {layout: 'LandscapeTwoBigFourSmall', photos: [0, 1, 2, 3, 4, 5]},
        {layout: 'FourInARow', photos: [6, 8, 7, 9]}
    ],
    'woodshedding-hi-low-stout': [
        {layout: 'TwoInARow', photos: [17, 6]},
        {layout: 'TwoPortraitOneLandscapeWithPadding', photos: [5, 16, 7]},
        {layout: 'ThreeInARow', photos: [8, 3, 15]},
        {layout: 'Spacer'},
        {layout: 'TwoInARow', photos: [2, 11]},
        {layout: 'Spacer'},
        {layout: 'LandscapeOneBigTwoMedium', photos: [0, 1, 9]},
        {layout: 'Spacer'},
        {layout: 'TwoPortraitTwoLandscape', photos: [12, 10, 13, 4]}
    ]
};

export const getAllPhotoIdsForLayout = (id: string) => {
    const layout = layouts?.[id];
    if (!layout) return [];

    const layoutPhotoIds = Object.entries(layout)
        .map(([_, value]) => value.photos)
        .filter(photos => photos !== undefined)
        .flat();

    return layoutPhotoIds;
};

// photos on tag pages are named by slug, as their order changes with tagging and ranking
export type TagLayoutBlock = Omit<PhotoBlock, 'photos'> & {photos?: string[]};

export const tagLayouts: Record<string, TagLayoutBlock[]> = {
    'pub-and-bar-photography': [
        {
            layout: 'ThreeInARow',
            photos: ['exterior', 'kays-bar', 'exterior-pub-front']
        },
        {
            layout: 'ThreeInARow',
            photos: [
                'the-red-herring-exterior-3',
                'woodshedding-taproom-pints',
                'butchers-taproom-exterior'
            ]
        },
        {layout: 'Spacer'},
        {
            layout: 'LandscapeOneBigTwoMedium',
            photos: ['pint-on-the-bar', 'guinness-box', 'auld-shillelagh-guinness'],
            props: {reverse: true}
        },
        {layout: 'Spacer'},
        {
            layout: 'ThreeInARow',
            photos: [
                'berwick-street-pub-lunch',
                'malt-house-taproom',
                'macintosh-ales-in-the-summer'
            ]
        },
        {layout: 'Spacer'},
        {
            layout: 'LandscapeOneBigTwoMedium',
            photos: ['paddy-and-pals', 'pembury-tavern-porter', 'pint-on-the-shelf']
        },
        {layout: 'Spacer'},
        {
            layout: 'ThreeInARow',
            photos: ['beak-badge', 'a-pint-of-lager', 'garrett-oliver-pouring-a-strong-dark-mild']
        },
        {layout: 'Spacer'},
        {
            layout: 'ThreeInARow',
            photos: ['interior-upstairs', 'the-lord-nelson', 'kings-head-courtyard-2']
        },
        {layout: 'Spacer'},
        {
            layout: 'TwoInARow',
            photos: ['customers-in-fox-and-goose-pub', 'newspapers-and-catchups-2']
        },
        {
            layout: 'OnePortraitTwoTopAndBottomLandscape',
            photos: ['lager-pint', 'garrett-oliver-pouring-a-strong-dark-mild', 'will-pouring-pint']
        },
        {layout: 'Spacer'},
        {
            layout: 'OnePortraitTwoLandscape',
            photos: ['pouring-a-pilsner', 'hviids-vinstue', 'will-pouring-pint']
        },
        {layout: 'Spacer'},
        {
            layout: 'ThreeInARow',
            photos: ['pouring-pilsners', 'stained-glass', 'pub-cat']
        },
        {
            layout: 'ThreeInARow',
            photos: [
                'pint-fox-and-goose-pub',
                'taplist-vocation-taproom',
                'blackfriars-tavern-exterior-lacons-sign'
            ]
        }
    ],
    'portrait-photography': [
        {
            layout: 'ThreeInARow',
            photos: ['david-bruce-portrait-2', 'tom-richard-george-jenkinson', 'barney-still-2']
        },
        {layout: 'Spacer'},
        {
            layout: 'ThreeInARowWithPadding',
            photos: ['brother-martin-and-chicken', 'barney-portrait-2', 'portait-jack-2']
        },
        {
            layout: 'ThreeInARowWithPadding',
            photos: [
                'jakob-grant-head-chef-the-prince',
                'brother-martin-new-pots',
                'garden-volunteer-2'
            ]
        },
        {layout: 'Spacer'},
        {
            layout: 'LandscapeOneBigTwoMedium',
            photos: ['aurel-and-his-hops', 'hamish', 'beak-brewers']
        },
        {layout: 'Spacer'},
        {
            layout: 'FourInARow',
            photos: [
                'exterior-portrait-jack',
                'david-bruce-portrait',
                'thornbridge-garrett-oliver-kings-arms',
                'john-and-his-tractor',
                'hamish-and-chris'
            ]
        },
        {
            layout: 'FourInARow',
            photos: [
                'prize-old-ale-pour-2',
                'barney-orchard-tasting',
                'head-brewer-owner-nightjar-brewery',
                'management-fox-and-goose-pub',
                'hamish-and-chris'
            ]
        },
        {layout: 'Spacer'},
        {
            layout: 'TwoPortraitTwoLandscape',
            photos: ['head-brewer-dave', 'volunteer', 'hamish-3', 'barney-eau-de-vie-tasting']
        },
        {layout: 'Spacer'},
        {
            layout: 'ThreeInARow',
            photos: ['paul-wood', 'chris', 'exterior-will']
        },
        {layout: 'Spacer'},
        {
            layout: 'TwoPortraitOneLandscapeWithPadding',
            photos: ['hebden-bridge-veg-worker', 'kill-the-bill', 'bride']
        }
    ],
    'beer-photography': [
        {
            layout: 'ThreeInARow',
            photos: [
                'five-points-beer-poking',
                'pilsner-urquell-unfiltered-from-barrel',
                'high-pour'
            ]
        },
        {layout: 'Spacer'},
        {
            layout: 'LandscapeOneBigTwoMedium',
            photos: ['pint-on-the-shelf', 'pembury-tavern-porter', 'pint-on-the-bar'],
            props: {reverse: true}
        },
        {layout: 'TwoInARow', photos: ['thornbridge-strong-dark-mild', 'auld-shillelagh-guinness']},
        {layout: 'Spacer'},
        {
            layout: 'ThreeInARow',
            photos: [
                'woodshedding-beer-hall-bitter',
                'low-pressure-stout-pour',
                'woodshedding-pint-on-the-bar'
            ]
        },
        {layout: 'Spacer'},
        {
            layout: 'FourInARow',
            photos: [
                'a-pint-of-lager',
                'high-pour-foam-2',
                'augustiner-helles-on-draught-at-the-kings-arms',
                'tynt-meadow-trappist-ale'
            ]
        },
        {layout: 'Spacer'},
        {
            layout: 'ThreeInARow',
            photos: ['macintosh-pint-on-bar', 'macintosh-pouring-pint-2', 'macintosh-pint']
        },
        {layout: 'Spacer'},
        {
            layout: 'OnePortraitTwoLandscape',
            photos: [
                'garrett-oliver-pouring-a-strong-dark-mild',
                'pint-fox-and-goose-pub',
                'gravity-pour-will'
            ]
        },
        {layout: 'Spacer'},
        {
            layout: 'OnePortraitSmallTwoLandscapeMedium',
            photos: ['pouring-a-pilsner', 'pouring-pilsners', 'prague-pints']
        },
        {layout: 'Spacer'},
        {
            layout: 'LandscapeTwoBigFourSmall',
            photos: [
                'uppers-and-downers',
                'stout-pint',
                'iron-pier-pints',
                'pints-of-bitter',
                'harvest-ale-1996-vintage',
                'pint-fox-and-goose-pub-2'
            ]
        },
        {layout: 'Spacer'},
        {
            layout: 'TwoPortraitOneLandscapeWithPadding',
            photos: [
                'walthamstow-beer-project-pint-2',
                'transmission-ipa',
                'five-points-iron-pier-pint'
            ]
        }
    ],
    'brewery-photography': [
        {
            layout: 'ThreeInARow',
            photos: ['beak-mashing-out-3', 'fermentation-tanks', 'walthamstow-beer-project-hopping']
        },
        {
            layout: 'TwoInARow',
            photos: ['lacons-brewery-exterior', 'brewery-gate']
        },
        {layout: 'Spacer'},
        {
            layout: 'ThreeInARowWithPadding',
            photos: ['iron-pier-mashing-out-2', 'five-points-green-hop-plume', 'beak-mashing-out']
        },
        {layout: 'Spacer'},
        {
            layout: 'TwoInARow',
            photos: ['brewer-ally-digging-out-mash', 'head-brewer-dave-cleaning-casks']
        },
        {
            layout: 'ThreeInARow',
            photos: ['brewer-ally-mashing-in-2', 'milling-2', 'brewery-courtyard']
        },
        {layout: 'Spacer'},
        {
            layout: 'TwoInARow',
            photos: ['iron-pier-hops-in-kettle', 'five-points-hopping-3']
        },
        {layout: 'Spacer'},
        {
            layout: 'LandscapeTwoBigFourSmall',
            photos: [
                'cask-room',
                'epochal-brewery-barrels',
                'casks',
                'cask-store',
                'spent-malt-cart',
                'brewery-yard-casks'
            ]
        },
        {layout: 'Spacer'},
        {
            layout: 'TwoPortraitOneLandscapeWithPadding',
            photos: [
                'vocation-brewery-5',
                'looking-into-vocation-brewery-canning-room',
                'vocation-brewery-3'
            ]
        },
        {layout: 'Spacer'},
        {
            layout: 'FourInARow',
            photos: [
                'bottling-line-little-valley-brewery',
                'bottling-line-bottles',
                'bottling-line-packing',
                'tank-pipes'
            ]
        },
        {layout: 'Spacer'},
        {
            layout: 'OnePortraitTwoTopAndBottomLandscape',
            photos: [
                'sven-hartmann-4',
                'harveys-brewery-on-film',
                'drayman-scott-picking-up-deliveries'
            ]
        },
        {layout: 'Spacer'},
        {
            layout: 'ThreeInARow',
            photos: ['brewhouse-2', 'fermentation-room-steam', 'rubbing-hops']
        },
        {layout: 'Spacer'},
        {
            layout: 'LandscapeOneBigTwoMedium',
            photos: ['meantime-brewery-kit-2', 'meantime-brewery-kit-3', 'brewhouse'],
            props: {reverse: true}
        },
        {layout: 'Spacer'},
        {
            layout: 'FourInARow',
            photos: [
                'iron-pier-mashing-out',
                'epochal-brewery',
                'father-mateusz-malt-room',
                'distillery-equipment-4'
            ]
        }
    ],
    'street-photography': [
        {layout: 'LandscapeOneBigTwoMedium', photos: ['paper-man', 'embrace', 'balaclava']},
        {layout: 'ThreeInARow', photos: ['husband-applications', 'pointing-finger', 'bride']},
        {layout: 'Spacer'},
        {layout: 'FourInARow', photos: ['fish-and-chips', 'dug', 'curzon', 'bus-stop']},
        {layout: 'Spacer'},
        {
            layout: 'ThreeInARow',
            photos: ['new-york-city-2023-12', 'cookies', 'new-york-city-2023-19']
        },
        {layout: 'TwoInARow', photos: ['new-york-city-2023-34', 'new-york-city-2023-25']},
        {layout: 'Spacer'},
        {
            layout: 'ThreeInARow',
            photos: ['fatigue', 'england-at-euros-2024-final-25', 'look-up']
        },
        {
            layout: 'TwoPortraitOneLandscapeWithPadding',
            photos: ['pride-balloon', 'kill-the-bill', 'jubilee']
        },
        {
            layout: 'ThreeInARow',
            photos: ['cafe', 'london-2024-11', 'new-york-city-2023-1']
        },
        {layout: 'Spacer'},
        {
            layout: 'LandscapeTwoBigFourSmall',
            photos: [
                'england-at-euros-2024-final-12',
                'england-at-euros-2024-final-2',
                'england-at-euros-2024-final-20',
                'england-at-euros-2024-final-4',
                'england-at-euros-2024-final-22',
                'england-at-euros-2024-final-23'
            ]
        },
        {layout: 'Spacer'},
        {layout: 'ThreeInARow', photos: ['weed', 'blade-runner', 'seeing-double']},
        {layout: 'Spacer'},
        {
            layout: 'LandscapeOneBigTwoMedium',
            photos: ['seeing-triple', 'macgyver', 'sprawl'],
            props: {reverse: true}
        },
        {layout: 'Spacer'},
        {layout: 'ThreeInARow', photos: ['jaisalmer-market', 'vegetables', 'bananas']},
        {layout: 'Spacer'},
        {
            layout: 'FourInARow',
            photos: ['london-2024-15', 'london-2024-3', 'london-2024-7', 'glove']
        },

        {layout: 'TwoInARow', photos: ['tube', 'hot-towel-shave']}
    ],
    'event-photography': [
        {
            layout: 'LandscapeOneBigTwoMedium',
            photos: ['euros-celebrations', 'beer-tasting-7', 'uppers-and-downers']
        },
        {
            layout: 'ThreeInARow',
            photos: ['morris-dancers-5', 'home-brewers-tent-10', 'beer-tasting-6']
        },
        {layout: 'Spacer'},
        {
            layout: 'TwoPortraitOneLandscapeWithPadding',
            photos: [
                'garrett-oliver-pouring-a-strong-dark-mild',
                'high-pour',
                'low-pressure-stout-pour'
            ]
        },
        {layout: 'Spacer'},
        {
            layout: 'ThreeInARow',
            photos: [
                'euros-2024-at-signature-brew-3',
                'euros-2024-at-signature-brew-2',
                'euros-2024-at-signature-brew'
            ]
        },
        {layout: 'Spacer'},
        {
            layout: 'LandscapeOneBigTwoMedium',
            photos: ['wbp-beers', 'wbp-picking-2', 'walthamstow-beer-project-hop-picking-6'],
            props: {reverse: true}
        },
        {layout: 'Spacer'},
        {
            layout: 'TwoInARow',
            photos: ['butchery-masterclass', 'thornbridge-garrett-oliver-kings-arms']
        },
        {layout: 'Spacer'},
        {
            layout: 'OnePortraitTwoLandscape',
            photos: ['hands-on-the-bar', 'double-hands', 'thornbridge-strong-dark-mild']
        },
        {layout: 'Spacer'},
        {
            layout: 'LandscapeTwoBigFourSmall',
            photos: [
                'england-at-euros-2024-final-17',
                'england-at-euros-2024-final-20',
                'england-at-euros-2024-final-22',
                'england-at-euros-2024-final-6',
                'england-at-euros-2024-final-24',
                'england-at-euros-2024-final-23'
            ]
        },
        {layout: 'Spacer'},
        {
            layout: 'OneLandscapeOnePortrait',
            photos: ['england-at-euros-2024-final-25', 'pride-balloon']
        }
    ]
};
