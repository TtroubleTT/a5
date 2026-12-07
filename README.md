# A5
## Authors
Names: Taylor Clark

Emails: clarktm1@uci.edu

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics
1. What framework(s) did you use?
I used Angular and Bootstrap.


2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.
I think npm install and then ng serve should just work. It's just an angular project with bootstrap and the index db storage from class.
Start in wiki-creator folder.


3. How long, in hours, did it take you to complete this assignment?
It took 22 hours.


4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.
https://v17.angular.io/tutorial/tour-of-heroes/toh-pt0
https://angular.dev/guide/components/outputs
https://getbootstrap.com/docs/5.3/getting-started/introduction/
https://www.w3schools.com/cssref/index.php
https://angular.dev/guide/components/host-elements
https://v17.angular.io/guide/component-styles
https://stackoverflow.com/questions/42827746/autosize-textarea-in-angular2
https://stackoverflow.com/questions/60018026/how-to-trigger-a-change-event-on-a-textarea-when-setting-the-value-via-ngmodel-b
https://stackoverflow.com/questions/42987244/how-to-get-files-from-angular-2-ondrop-event/70768439
https://stackoverflow.com/questions/59208257/file-input-event-type-in-angular/59208333
https://angular.dev/guide/templates/variables
https://stackoverflow.com/questions/49840174/angular-using-selected-file-for-image-preview/49854423


5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?
None.


## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?

11/10
- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 1/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 2/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.
Literally so much styling just open any of the .css files. style.css has Raleway font.
I did a color scheme of a more dark view with pink highlights for things that are interactable.
The 3rd css property is I guess border. I added borders. There's also much more than that.


### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.
My app used a bunch of components but the main ones were my different block components I made that all inherited from
a basic block parent class. As many of them in any order could be added to a page and then shown in the viewing page.


9. pages.
I had two main pages the home page that showed off the entries and the creating a new page that lets you use the different
blocks to create your wiki page. Then each wiki page on the home page could be clicked to show off its actual wiki page.


10. interactive feature(s).
On the create page it let you click buttons to let you choose what order you added the different blocks that made up a
page. Then those blocks had interactivity like the header / paragraph you could enter text that would save and the image
you could upload an image from your computer.


### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.
I added the ability to back up logged data to IndexDB. It saved first the actual pages that existed and then the actual contents
of the page in their correct order. This meaningfully impacts user experience because they are getting to save full wiki pages.
It is not just a basic setting, but they could make a whole wiki and relaunch it and everything would still be there.


### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.
The principle my app demonstrates is being responsive. As the size gets smaller the layout of the elements reposition themselves to be better seen.
This mattered for my website specifically because there can be many different sizes of computer screens or maybe someone has
their screen windowed. Or they could be viewing it on phone and the responsiveness makes it look good there.
On small screens my app which usually has multiple things in a row has them all go one by one  making it easy to view.


