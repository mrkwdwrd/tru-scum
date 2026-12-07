import twitterAmelia from '@/assets/users/twitter/amelia.jpg'
import twitterGreg from '@/assets/users/twitter/greg.jpg'
import twitterJk from '@/assets/users/twitter/jk.jpg'
import igEvyves from '@/assets/users/ig/evyves.jpg'
import igJuniper from '@/assets/users/ig/juniper.jpg'
import igGreg from '@/assets/users/ig/greg.jpg'
import comrade from '@/assets/profile-images/comrade.png'
import gregPost1 from '@/assets/images/instagram/greg-post1.jpg'
import gregPost2 from '@/assets/images/instagram/greg-post2.jpg'
import gregHousemate from '@/assets/images/instagram/greg-housemate.jpg'

export const twitter = {
  amelia: {
    name: 'Amelia Collins',
    verified: true,
    handle: '@aecollins_92',
    bio: 'Real women only.',
    avatar: twitterAmelia
  },
  greg: {
    name: 'The Logic Trap',
    verified: true,
    handle: '@thelogictrapper',
    bio: '',
    avatar: twitterGreg
  },
  jk: {
    name: 'J.K. Rowling',
    verified: true,
    handle: '@jk_rowling',
    bio: 'Writer sometimes known as Robert Galbraith',
    avatar: twitterJk
  }
}
export const chat = {
  evyves: {
    name: 'EvYves',
    avatar: igEvyves,
  },
  comrade: {
    name: 'Julian',
    avatar: comrade,
  }
}

export const instagram = {
  juniper: {
    name: 'Juniper',
    handle: 'its_me_juniper',
    bio: '16 ♑️ ftm non-binary transmasc (he/they)<br />silly lil internet boi',
    stories: false,
    posts: 949,
    followers: 311,
    following: 410,
    pronouns: 'He/They',
    link: 'http://tiktok.com/@juniper.in.bloom148',
    avatar: igJuniper,
    images: []
  },
  greg: {
    name: 'Greg',
    handle: 'greg_arious',
    bio: 'Keeper of both facts and logic<br />Streaming every Thursday',
    stories: true,
    posts: 84,
    followers: 5789,
    following: 2319,
    pronouns: 'He/Him',
    link: 'youtube.com/@TheLogicTrap',
    avatar: igGreg,
    images: [
      gregPost1,
      gregPost2,
      gregHousemate,
    ]
  },
  evyves: {
    name: 'EvYves',
    handle: 'everyday_evyves',
    bio: 'Queer AF<br />Soundtracking my life 🎵🎶',
    stories: true,
    posts: 16,
    followers: 312,
    following: 587,
    pronouns: 'They/Them',
    link: null,
    avatar: igEvyves,
    images: null
  }
}
