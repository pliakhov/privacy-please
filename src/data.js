export const pages = [
 ['home','★','Home sweet homepage'], ['viral','✦','OMG! I went viral!'], ['faces','☺','Context collapse in action'], ['time','⌛','Internet time machine'], ['ai','▣','The AI knows too much'], ['detective','⌕','Privacy detective'], ['links','↗','Cool links & stuff']
];
export const stages = [
 {time:'8:00 PM • upload',views:24,groups:['Friends'],messages:[['Bestie99','HAHA, that is so us before a test.']],opportunity:'You made your friends laugh.',risk:'Your intended audience knows your school jokes.'},
 {time:'8:12 PM • shared',views:1428,groups:['Friends','Schoolmates'],messages:[['SchoolMemes','Everyone in our school is sharing this!'],['Bestie99','You are getting famous!']],opportunity:'New classmates want to collaborate.',risk:'People outside your friend group now see the joke.'},
 {time:'8:35 PM • recommended',views:52891,groups:['Friends','Schoolmates','Strangers','Creators'],messages:[['ComedyCentralFan','Can we feature this in our compilation?'],['RandomUser','Is this supposed to be serious?']],opportunity:'A creator invites you to make another sketch.',risk:'A repost strips away the caption and the original context.'},
 {time:'9:02 PM • viral!',views:1204892,groups:['Friends','Schoolmates','Strangers','Creators','Family','Teachers','Brands'],messages:[['CreatorClub','Want to join our comedy project?'],['AuntieJ','Is this about your actual school?'],['TeacherM','Can we talk about this tomorrow?'],['BrandRep','Interested in a sponsored video?']],opportunity:'You have creative and potential paid opportunities.',risk:'Many audiences with different expectations see the same clip at once.'}
];
export const scenarios = [
 ['You make a silly video about being nervous before a test.','You might share this widely, or prefer people who understand the joke.'],
 ['You want to talk about a difficult day at school.','A trusted person may respond differently from a stranger.'],
 ['You are learning a new hobby and are not ready to show your work.','Privacy gives you room to experiment without an audience.']
];
export const timeStages = [
 ['13','The upload','You post a goofy lip-sync clip for your friends. They know it is a joke.'],
 ['16','New friends','A recommendation brings the old clip into your new classmates’ feeds.'],
 ['18','A new chapter','A club member finds a repost. The original date and caption are missing.'],
 ['23','A different you','A colleague sees the clip. You have grown, but the clip has stayed the same.']
];
export const clues = [
 {quote:'We collect the videos you upload and the device you use.',question:'What information is collected?',options:['Only my username','My videos and device information','Nothing if my account is private'],correct:1,why:'A private account can limit who sees posts, but it does not necessarily stop the service from collecting information.'},
 {quote:'We may share viewing activity with advertising partners to personalize ads.',question:'What new context does this introduce?',options:['Advertising and commercial profiling','Only my friends’ chats','No new context'],correct:0,why:'Information from a social activity can flow into an advertising context. Look for purposes and recipients, not just audience settings.'},
 {quote:'We may retain backups after deletion for up to 90 days.',question:'What does this tell you?',options:['All copies disappear immediately','A platform can never delete information','Some backup copies may remain for a limited period'],correct:2,why:'Retention matters. Ask what is kept, for how long, and why; screenshots or reposts may also survive outside the platform.'},
 {quote:'Optional personalization uses are turned on unless you switch them off.',question:'What would a more privacy-protective design offer?',options:['Hide the settings','A separate, clear opt-in choice','Require more personal information'],correct:1,why:'Meaningful choices should be understandable. Canada’s OPC Children’s Privacy Code recommends opt-in consent for non-essential uses.'}
];
export const sources = [
 ['Scholarly','Goffman, E. (1956). The presentation of self in everyday life. University of Edinburgh, Social Sciences Research Centre.','Audience segregation and different ways of presenting ourselves.',null],
 ['Scholarly','Meyrowitz, J. (1985). No sense of place: The impact of electronic media on social behavior. Oxford University Press.','How media can disrupt boundaries between social situations.',null],
 ['Scholarly','Marwick, A. E., & boyd, d. (2011). I tweet honestly, I tweet passionately: Twitter users, context collapse, and the imagined audience. New Media & Society, 13(1), 114–133.','The convergence of audiences online.','https://doi.org/10.1177/1461444810365313'],
 ['Scholarly','Brandtzaeg, P. B., & Lüders, M. (2018). Time collapse in social media: Extending the context collapse. Social Media + Society, 4(1).','The collision between past and present online.','https://doi.org/10.1177/2056305118763349'],
 ['Scholarly','Nissenbaum, H. (2011). A contextual approach to privacy online. Daedalus, 140(4), 32–48.','Privacy as appropriate information flows.','https://www.amacad.org/publication/daedalus/contextual-approach-privacy-online'],
 ['Policy','Office of the Privacy Commissioner of Canada. (2026). Children’s privacy code — What you need to know about your privacy.','Youth-friendly explanation of organizational responsibilities and privacy choices.','https://www.priv.gc.ca/childrensprivacycode'],
 ['Policy','Office of the Privacy Commissioner of Canada. (2018). Guidelines for obtaining meaningful consent.','Questions to ask about collection, purposes, disclosure and risks.','https://www.priv.gc.ca/en/privacy-topics/privacy-for-businesses/appropriate-handling-of-personal-information/collecting-personal-information-and-consent/consent/gl_omc_201805/'],
 ['Research','MediaSmarts. Young Canadians speak out: A qualitative research project on privacy and consent.','Young people want meaningful and understandable consent.','https://mediasmarts.ca/research-and-evaluation/young-canadians-speak-out-qualitative-research-project-privacy-and-consent'],
 ['Research','MediaSmarts. Algorithmic awareness: Conversations with young Canadians about artificial intelligence and privacy.','How AI and algorithms can infer information from other data.','https://mediasmarts.ca/research-reports/algorithmic-awareness-conversations-young-canadians-about-artificial-intelligence-privacy'],
 ['Media','ABC News. (2011, August 9). Rebecca Black, YouTube sensation turned award-winning pop star, talks about growing fame and harassment.','A real example of opportunities and harassment following viral fame.','https://abcnews.com/entertainment/rebecca-black-youtube-sensation-turned-award-winning-pop/story?id=14264051'],
 ['Help','MediaSmarts. Privacy.','Accessible digital media literacy resources.','https://mediasmarts.ca/digital-media-literacy/digital-issues/privacy'],
 ['Scholarly','boyd, d. (2002). Faceted Id/entity: Managing representation in a digital world [Master’s thesis, Massachusetts Institute of Technology].','Early online communities, persistent archives, and managing different facets of identity.','https://www.media.mit.edu/publications/faceted-identity-managing-representation-in-a-digital-world/'],
 ['Scholarly','Davis, J. L., & Jurgenson, N. (2014). Context collapse: Theorizing context collusions and collisions. Information, Communication & Society, 17(4), 476–485.','Intentional and unintentional convergence of contexts.','https://doi.org/10.1080/1369118X.2014.888458'],
 ['Scholarly','Moss, E., Watkins, E., Persaud, C., Nafus, D., Karunaratne, P., & Sloane, M. (2026). Context collapse: Barriers to adoption for generative AI in workplace settings [Preprint]. arXiv.','AI tools can confuse project and client contexts; context rot can make old information irrelevant.','https://arxiv.org/abs/2604.05151'],
 ['Scholarly','Mathiesen, T. (1997). The viewer society: Michel Foucault’s “Panopticon” revisited. Theoretical Criminology, 1(2), 215–234.','The synopticon: the many watching the few.','https://doi.org/10.1177/1362480697001002003']
];
