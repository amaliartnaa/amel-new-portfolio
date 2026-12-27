import type { ProjectStory } from '@/data/project-stories';

// Numbers and charts come from the VGG19_KNN_Bunga_Matahari_v26_best notebook.
// Snippets are trimmed, and their comments are translated from Indonesian.
export const sunflowerDiseaseStory: ProjectStory = {
  slug: 'sunflower-disease',
  intro:
    'For my undergraduate final project, I taught a computer to look at a photo of a sunflower and tell whether the plant is healthy or sick. This is the story of how two very different methods, one deep and one simple, ended up working together.',
  context: 'Undergraduate final project, ITS · Final grade: A',
  scope: 'Data preparation, model training & evaluation',
  focus: 'Deep learning · Machine learning · Computer vision',
  processTitle: 'How I built it, from photos to predictions',
  decisionsTitle: 'The choices behind the model',
  galleryTitle: 'The results up close',
  takeawaysTitle: 'What I learned, and what I would question',
  overview: [
    'Some sunflower diseases are easy to confuse. A leaf with downy mildew and a leaf with scars can both look yellow, patchy, and tired. My final project asked whether a computer could learn to tell them apart from a photo alone.',
    'The official title is “Implementation and Performance Analysis of a Hybrid Model Combining VGG19 Transfer Learning and K-Nearest Neighbor for Sunflower Plant Disease Classification”. That is a long way of saying that the work is split between two models. VGG19, a deep learning network, looks at the photo and describes it in numbers. K-Nearest Neighbors, or KNN, a classic machine learning method, compares those numbers with photos it already knows and picks the closest match.',
    'The model sorts photos into five classes: downy mildew, gray mold, leaf scars, healthy leaves, and healthy flowers. On 359 photos kept aside for testing, it got 349 right, an accuracy of 97.21%. I am also happy to share that I received an A for my final project course.',
  ],
  background: {
    title: 'Why sunflowers, and why this method',
    paragraphs: [
      'Sunflowers are grown for vegetable oil and animal feed, so a sick field means lost income. Downy mildew is one of the most damaging diseases. In a badly contaminated field, it can destroy up to the entire harvest. The earlier a disease is recognized, the better the chance of controlling it.',
      'In the field, that recognition still depends mostly on the human eye. It takes experience, two people can disagree, and early symptoms are easy to miss. Experts and laboratory tests are not always affordable, and there are fewer automatic tools for sunflowers than for crops such as rice and potatoes. A photo, on the other hand, is something almost anyone can take.',
      'The method came from reading earlier research. One study combined VGG19 with KNN on another plant disease dataset and reached 99.1% accuracy. That made me want to see how the same pair would do on sunflowers, and which settings would suit it best. The project stops at the model itself: I built and analyzed it, but I did not build an app around it.',
    ],
  },
  process: [
    {
      title: 'Get to know the photos',
      body: 'I started with 2,392 photos in five folders, one for each class: 470 of downy mildew, 398 of gray mold, 509 of leaf scars, 515 of healthy leaves, and 500 of healthy flowers. The classes are fairly balanced, so the model could not do well just by guessing the most common one. The photos come from two public datasets. The first has three leaf classes but only one flower class, gray mold, so I added healthy flowers from a second dataset to give it something to be compared with. Every photo was resized to 224 × 224 pixels, the size VGG19 expects, and its pixel values were scaled to between 0 and 1.',
      images: [
        {
          src: '/images/projects/stories/sunflower-samples.jpg',
          alt: 'Eight sample training photos of sunflowers labelled Fresh Flower, Gray mold, Downy mildew, and Fresh Leaf',
          caption:
            'A few training photos. Some are rotated or have black corners, because the collection already contains edited copies of its photos.',
          width: 1205,
          height: 495,
        },
      ],
    },
    {
      title: 'Split them into three groups',
      body: 'Testing a model on photos it has already studied would be like giving students the exam answers in advance. So I divided the photos: 1,674 for training, 359 for checking progress along the way, and 359 for the final test. The split is stratified, which means every group keeps the same mix of classes.',
      images: [
        {
          src: '/images/projects/stories/sunflower-distribution.png',
          alt: 'Bar chart of training, validation, and testing photos for each of the five classes',
          caption:
            'How many photos of each class went into testing (blue), training (orange), and validation (green).',
          width: 989,
          height: 490,
        },
      ],
      snippets: [
        {
          title: 'A 70 : 15 : 15 split that keeps the class balance',
          language: 'python',
          code: `X_train, X_temp, y_train, y_temp = train_test_split(
    X, y, test_size=0.30, random_state=42, stratify=y
)
X_val, X_test, y_val, y_test = train_test_split(
    X_temp, y_temp, test_size=0.5, random_state=42, stratify=y_temp
)`,
        },
      ],
    },
    {
      title: 'Borrow the eyes of VGG19',
      body: 'Training a deep network from zero needs far more photos than I had. Transfer learning offers a shortcut. VGG19 has already learned from ImageNet, a very large collection of everyday photos, so it knows how to notice edges, textures, and shapes. I kept its early layers frozen and let only the last ten learn about sunflowers. During training, the photos were also rotated, shifted, zoomed, and flipped a little, so the model would not simply memorize them.',
      snippets: [
        {
          title: 'One network, two ways to use it',
          language: 'python',
          code: `vgg_base = VGG19(weights='imagenet', include_top=False, input_tensor=inputs)

vgg_base.trainable = True
for layer in vgg_base.layers[:-10]:
    layer.trainable = False

# Each photo becomes 512 numbers
features = GlobalAveragePooling2D()(vgg_base.output)

x = Dense(256, activation='relu')(features)
x = Dropout(0.5)(x)
predictions = Dense(5, activation='softmax')(x)

model_full = Model(inputs, predictions)  # used for fine-tuning
model_feat = Model(inputs, features)     # used to feed KNN`,
        },
      ],
    },
    {
      title: 'Teach it slowly',
      body: 'I trained the network for 25 epochs, meaning 25 rounds of learning, on a GPU in Google Colab. The learning rate was very small, 0.000005, because big steps could erase what VGG19 already knew. I also set up a few safety nets: training would stop early if progress stalled, the learning rate would drop on a plateau, and the best version would be kept.',
      images: [
        {
          src: '/images/projects/stories/sunflower-training.png',
          alt: 'Two line charts showing training and validation loss falling, and accuracy rising, over 25 epochs',
          caption:
            'Loss on the left, accuracy on the right. The orange line is the one I watched, because it comes from the validation photos.',
          width: 1289,
          height: 390,
        },
      ],
      result:
        'Validation accuracy climbed from 73.8% after the first round to 94.2% after the last.',
    },
    {
      title: 'Turn every photo into 512 numbers',
      body: 'This is where the two methods meet. Instead of letting VGG19 give the final answer, I removed its last part and kept the 512 numbers it produces for each photo. You can think of them as a fingerprint: photos that look alike should have fingerprints that are close to each other. To see whether that was true, I squeezed the numbers down to two dimensions and drew them.',
      snippets: [
        {
          title: 'Extracting the features once, then saving them',
          language: 'python',
          code: `train_feat = model_feat.predict(X_train)
val_feat = model_feat.predict(X_val)
test_feat = model_feat.predict(X_test)

print(train_feat.shape[1])  # 512

# Saved, so they do not have to be extracted again every session
np.save('train_feat_5kelas.npy', train_feat)
np.save('val_feat_5kelas.npy', val_feat)
np.save('test_feat_5kelas.npy', test_feat)`,
        },
      ],
      images: [
        {
          src: '/images/projects/stories/sunflower-features.webp',
          alt: 'Two scatter plots, t-SNE and PCA, of the test photos coloured by class, with healthy flowers and gray mold far from the leaf classes',
          caption:
            'Each dot is one test photo. Healthy flowers (purple) and gray mold (blue) sit in their own corners, while downy mildew (red) and leaf scars (orange) overlap.',
          width: 1489,
          height: 592,
        },
      ],
      result:
        'This picture already hinted at the ending. If the model was going to make mistakes, they would be between the leaves.',
    },
    {
      title: 'Let KNN make the decision',
      body: 'KNN is simple: to label a new photo, it looks at the closest known photos and follows them. The questions are how many neighbors to ask, how to measure distance, and whether closer neighbors should count more. I did not want to guess, so GridSearchCV tried all 48 combinations with five-fold cross-validation, using only the training photos.',
      snippets: [
        {
          title: 'Trying 48 versions of KNN',
          language: 'python',
          code: `param_grid = {
    'n_neighbors': [1, 3, 5, 7, 9, 11, 13, 15],
    'metric': ['euclidean', 'manhattan', 'minkowski'],
    'weights': ['uniform', 'distance'],
}
grid = GridSearchCV(
    KNeighborsClassifier(), param_grid, cv=5, scoring='accuracy'
)
grid.fit(train_feat, y_train)`,
        },
      ],
      images: [
        {
          src: '/images/projects/stories/sunflower-k-values.png',
          alt: 'Line chart of average cross-validation accuracy by number of neighbors, highest at K equals 1',
          caption:
            'Average accuracy for each number of neighbors (K). Asking more neighbors made the answers worse.',
          width: 889,
          height: 390,
        },
      ],
      result:
        'The best setting was a single neighbor with Manhattan distance, at 96.59% in cross-validation.',
    },
    {
      title: 'Open the test photos',
      body: 'Then came the real test. I gave the model the 359 photos it had not been trained on. It classified 349 correctly. Every healthy flower and every case of gray mold was right. All ten mistakes happened between leaf classes, and six of them were leaf scars mistaken for downy mildew. Not once did it confuse a leaf with a flower.',
      images: [
        {
          src: '/images/projects/stories/sunflower-confusion.png',
          alt: 'Confusion matrix for five classes with 69, 75, 75, 60, and 70 correct predictions, and six leaf scars predicted as downy mildew',
          caption:
            'Rows are the true classes and columns are the predictions. The diagonal holds the correct answers.',
          width: 1353,
          height: 490,
        },
      ],
      result: '97.21% accuracy, with an average F1-score of 97.30%.',
    },
    {
      title: 'Look beyond accuracy',
      body: 'One accuracy number can hide a weak class, so I checked each one with three more questions. Precision asks: when the model names a disease, how often is it right? Recall asks: of all the plants with that disease, how many did it find? The F1-score balances the two. Healthy flowers and gray mold scored 100% on everything. Downy mildew had the lowest precision, 90.8%, because some leaf scars were counted as downy mildew. For the same reason, leaf scars had the lowest recall, 92.1%.',
      images: [
        {
          src: '/images/projects/stories/sunflower-class-scores.png',
          alt: 'Bar chart of precision, recall, and F1-score for each of the five classes',
          caption:
            'Precision (blue), recall (red), and F1-score (green) for each class.',
          width: 1089,
          height: 490,
        },
      ],
      result:
        'The lowest F1-score belongs to downy mildew, at 93.9%, followed by leaf scars at 94.6%.',
    },
    {
      title: 'Try again with leaves only',
      body: 'Leaves and flowers look very different, so I needed to check that the model was not simply telling plant parts apart. I took the three leaf classes, 1,494 photos in total, and repeated the whole process with a separate model: a new split, new fine-tuning, new features, and a new search for the best KNN. It got 193 of its 225 test photos right.',
      images: [
        {
          src: '/images/projects/stories/sunflower-leaf-only.png',
          alt: 'Confusion matrix for the leaf-only model with 60, 69, and 64 correct predictions',
          caption:
            'The leaf-only model. All three leaf classes are now confused with one another.',
          width: 1344,
          height: 490,
        },
        {
          src: '/images/projects/stories/sunflower-comparison.png',
          alt: 'Bar chart comparing the five-class model at 97.21% with the leaf-only model at 85.78%',
          caption: 'Test accuracy of the main model and the leaf-only model.',
          width: 690,
          height: 390,
        },
      ],
      result:
        'The leaf-only model reached 85.78%, lower than the main model. The comparison is not fully fair, because only four layers were unfrozen in this run instead of ten. I read it as a sign that the leaves are the hard part, not as proof that more classes help.',
    },
    {
      title: 'Hand it a brand new photo',
      body: 'So far, every photo came from the same collection. For the last step, I uploaded a sunflower photo from outside the dataset. It went through the same path as the others: resized, turned into 512 numbers by VGG19, then matched by KNN.',
      snippets: [
        {
          title: 'From a new photo to a prediction',
          language: 'python',
          code: `img = cv2.cvtColor(cv2.imread(fname), cv2.COLOR_BGR2RGB)
img = cv2.resize(img, (224, 224)).astype('float32') / 255.0

feat = model_feat.predict(np.expand_dims(img, 0))
prediction = categories[knn_model.predict(feat)[0]]`,
        },
      ],
      images: [
        {
          src: '/images/projects/stories/sunflower-new-photo.jpg',
          alt: 'A sunflower in a field, classified as Fresh Flower with 100 percent confidence',
          caption:
            'The prediction, “Fresh Flower”, is correct. The 100% needs some care, though: with a single neighbor, KNN always reports full confidence.',
          width: 446,
          height: 490,
        },
      ],
      result: 'A healthy flower, recognized as a healthy flower.',
    },
  ],
  decisions: [
    {
      title: 'Combine deep learning with a simple classifier',
      body: 'VGG19 is good at seeing, but training it for the whole job is heavy. KNN is simple and has no separate training phase, so it makes a light final step. It is also easy to explain. When KNN gives an answer, I can point to the exact training photo it matched. For a tool that says a plant is sick, I like being able to show why.',
    },
    {
      title: 'Choose the settings before opening the test set',
      body: 'I picked the KNN settings from cross-validation on the training photos. Later I also drew a chart of every combination on the test photos, but only to compare them, not to choose the winner.',
    },
    {
      title: 'Read the differences honestly',
      body: 'Manhattan distance scored 97.21% and Euclidean 96.94%. It sounds like a win, but on 359 photos the gap is exactly one photo. Minkowski matched Euclidean perfectly for a simpler reason: with its default setting, the two are the same formula.',
    },
  ],
  gallery: [
    {
      src: '/images/projects/stories/sunflower-predictions.webp',
      alt: 'Six test photos of sunflowers and leaves with correct predictions written in green',
      caption:
        'Six random test photos with the prediction on the first line and the true class on the second. Green means the model got it right.',
      width: 1194,
      height: 788,
    },
    {
      src: '/images/projects/stories/sunflower-heatmap.png',
      alt: 'Heatmap of test accuracy for each distance metric, weighting, and number of neighbors',
      caption:
        'Test accuracy for all 48 KNN combinations. The darkest column is K=1, whichever distance is used.',
      width: 1278,
      height: 490,
    },
  ],
  takeaways: [
    'I did not get here on the first try. My first version had four classes and scored 88.38% on its test photos. The repository now holds more than twenty numbered notebooks, each with something adjusted. Part of the improvement also comes from adding healthy flowers, a class that turned out to be easy, so the two scores are not a direct comparison.',
    'The most important lesson is to be careful with a high number. The photo collection already contained edited copies, such as rotated, blurred, and zoomed versions of the same picture. Because I split the photos at random, copies of one picture could end up in both training and testing. That makes the test easier than real life, so I treat 97.21% as an optimistic result rather than a promise.',
    'It also showed me what I enjoy about this field. Training the model was only one part. The rest was asking why it was right, why it was wrong, and whether I should believe it.',
  ],
  nextSteps: [
    'Group the edited copies of each photo before splitting, so the same picture never appears in both training and testing.',
    'Test the model on new photos taken in a real sunflower field.',
    'Repeat the leaf-only experiment with the same ten unfrozen layers, for a fair comparison.',
    'Compare VGG19 with newer and lighter networks such as EfficientNet, then try the model in a mobile app with farmers.',
  ],
  sources: {
    title: 'Where the photos and ideas came from',
    description:
      'I did not start from nothing. These are the datasets I used and some of the papers that guided me. The full list is in the bibliography of my thesis.',
    groups: [
      {
        title: 'Datasets',
        items: [
          {
            title:
              'Sun Flower Fruits and Leaves dataset for Sunflower Disease Classification through Machine Learning and Deep Learning',
            credit: 'Rajbongshi, 2022 · Mendeley Data · CC BY 4.0',
            note: 'The 1,892 photos of downy mildew, gray mold, leaf scars, and healthy leaves, taken at a research farm in Gazipur, Bangladesh.',
            href: 'https://doi.org/10.17632/b83hmrzth8.1',
          },
          {
            title:
              'Sunflower Growth Stage Image Dataset for Phenological Classification',
            credit: 'Jibon et al., 2025 · Mendeley Data · CC BY 4.0',
            note: 'The 500 photos of healthy flowers.',
            href: 'https://doi.org/10.17632/byftmdzg4g.2',
          },
        ],
      },
      {
        title: 'Papers',
        items: [
          {
            title:
              'Advancing plant leaf disease detection integrating machine learning and deep learning',
            credit: 'Sujatha et al., 2025 · Scientific Reports',
            note: 'The study that paired VGG19 with KNN, and the foundation of my method.',
            href: 'https://doi.org/10.1038/s41598-024-72197-2',
          },
          {
            title:
              'An extensive sunflower dataset representation for successful identification and classification of sunflower diseases',
            credit: 'Sara et al., 2022 · Data in Brief',
            note: 'The paper that describes the sunflower disease photos.',
            href: 'https://doi.org/10.1016/j.dib.2022.108043',
          },
          {
            title:
              'Recognition of Sunflower Diseases Using Hybrid Deep Learning and Its Explainability with AI',
            credit: 'Ghosh et al., 2023 · Mathematics',
            note: 'On how sunflower diseases are recognized today, and why a hybrid model can help.',
            href: 'https://doi.org/10.3390/math11102241',
          },
          {
            title: 'The sunflower downy mildew pathogen Plasmopara halstedii',
            credit: 'Gascuel et al., 2015 · Molecular Plant Pathology',
            note: 'On how much damage downy mildew can do.',
            href: 'https://doi.org/10.1111/mpp.12164',
          },
          {
            title:
              'Non-parametric Nearest Neighbor Classification Based on Global Variance Difference',
            credit:
              'Deng et al., 2023 · International Journal of Computational Intelligence Systems',
            note: 'On why KNN is simple and needs no separate training phase.',
            href: 'https://doi.org/10.1007/s44196-023-00200-1',
          },
        ],
      },
    ],
  },
};
