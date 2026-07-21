/**
 * 心聆 - 心理测评量表数据
 *
 * SAS（焦虑自评量表）和 SDS（抑郁自评量表）
 * 20道题目，每题4个选项（1-4分）
 */

// SAS 焦虑自评量表
export const SAS_QUESTIONS = [
  {
    text: '1. 我觉得比平常容易紧张和着急。',
    options: [
      { value: 1, label: '没有或很少时间' },
      { value: 2, label: '小部分时间' },
      { value: 3, label: '相当多时间' },
      { value: 4, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '2. 我无缘无故地感到害怕。',
    options: [
      { value: 1, label: '没有或很少时间' },
      { value: 2, label: '小部分时间' },
      { value: 3, label: '相当多时间' },
      { value: 4, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '3. 我容易心里烦乱或觉得惊恐。',
    options: [
      { value: 1, label: '没有或很少时间' },
      { value: 2, label: '小部分时间' },
      { value: 3, label: '相当多时间' },
      { value: 4, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '4. 我觉得我可能将要发疯。',
    options: [
      { value: 1, label: '没有或很少时间' },
      { value: 2, label: '小部分时间' },
      { value: 3, label: '相当多时间' },
      { value: 4, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '5. 我觉得一切都很好，也不会发生什么不幸。',
    options: [
      { value: 4, label: '没有或很少时间' },
      { value: 3, label: '小部分时间' },
      { value: 2, label: '相当多时间' },
      { value: 1, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '6. 我手脚发抖打颤。',
    options: [
      { value: 1, label: '没有或很少时间' },
      { value: 2, label: '小部分时间' },
      { value: 3, label: '相当多时间' },
      { value: 4, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '7. 我因为头痛、颈痛和背痛而苦恼。',
    options: [
      { value: 1, label: '没有或很少时间' },
      { value: 2, label: '小部分时间' },
      { value: 3, label: '相当多时间' },
      { value: 4, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '8. 我感觉容易衰弱和疲乏。',
    options: [
      { value: 1, label: '没有或很少时间' },
      { value: 2, label: '小部分时间' },
      { value: 3, label: '相当多时间' },
      { value: 4, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '9. 我觉得心平气和，并且容易安静坐着。',
    options: [
      { value: 4, label: '没有或很少时间' },
      { value: 3, label: '小部分时间' },
      { value: 2, label: '相当多时间' },
      { value: 1, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '10. 我觉得心跳得很快。',
    options: [
      { value: 1, label: '没有或很少时间' },
      { value: 2, label: '小部分时间' },
      { value: 3, label: '相当多时间' },
      { value: 4, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '11. 我因为一阵阵头晕而苦恼。',
    options: [
      { value: 1, label: '没有或很少时间' },
      { value: 2, label: '小部分时间' },
      { value: 3, label: '相当多时间' },
      { value: 4, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '12. 我有晕倒发作，或觉得要晕倒似的。',
    options: [
      { value: 1, label: '没有或很少时间' },
      { value: 2, label: '小部分时间' },
      { value: 3, label: '相当多时间' },
      { value: 4, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '13. 我吸气呼气都感到很容易。',
    options: [
      { value: 4, label: '没有或很少时间' },
      { value: 3, label: '小部分时间' },
      { value: 2, label: '相当多时间' },
      { value: 1, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '14. 我的手脚麻木和刺痛。',
    options: [
      { value: 1, label: '没有或很少时间' },
      { value: 2, label: '小部分时间' },
      { value: 3, label: '相当多时间' },
      { value: 4, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '15. 我因为胃痛和消化不良而苦恼。',
    options: [
      { value: 1, label: '没有或很少时间' },
      { value: 2, label: '小部分时间' },
      { value: 3, label: '相当多时间' },
      { value: 4, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '16. 我常常要小便。',
    options: [
      { value: 1, label: '没有或很少时间' },
      { value: 2, label: '小部分时间' },
      { value: 3, label: '相当多时间' },
      { value: 4, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '17. 我的手常常是干燥温暖的。',
    options: [
      { value: 4, label: '没有或很少时间' },
      { value: 3, label: '小部分时间' },
      { value: 2, label: '相当多时间' },
      { value: 1, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '18. 我脸红发热。',
    options: [
      { value: 1, label: '没有或很少时间' },
      { value: 2, label: '小部分时间' },
      { value: 3, label: '相当多时间' },
      { value: 4, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '19. 我容易入睡并且一夜睡得很好。',
    options: [
      { value: 4, label: '没有或很少时间' },
      { value: 3, label: '小部分时间' },
      { value: 2, label: '相当多时间' },
      { value: 1, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '20. 我做噩梦。',
    options: [
      { value: 1, label: '没有或很少时间' },
      { value: 2, label: '小部分时间' },
      { value: 3, label: '相当多时间' },
      { value: 4, label: '绝大部分或全部时间' }
    ]
  }
]

// SDS 抑郁自评量表
export const SDS_QUESTIONS = [
  {
    text: '1. 我觉得闷闷不乐，情绪低沉。',
    options: [
      { value: 1, label: '没有或很少时间' },
      { value: 2, label: '小部分时间' },
      { value: 3, label: '相当多时间' },
      { value: 4, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '2. 我觉得一天之中早晨最好。',
    options: [
      { value: 4, label: '没有或很少时间' },
      { value: 3, label: '小部分时间' },
      { value: 2, label: '相当多时间' },
      { value: 1, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '3. 我一阵阵哭出来或觉得想哭。',
    options: [
      { value: 1, label: '没有或很少时间' },
      { value: 2, label: '小部分时间' },
      { value: 3, label: '相当多时间' },
      { value: 4, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '4. 我晚上睡眠不好。',
    options: [
      { value: 1, label: '没有或很少时间' },
      { value: 2, label: '小部分时间' },
      { value: 3, label: '相当多时间' },
      { value: 4, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '5. 我吃得跟平常一样多。',
    options: [
      { value: 4, label: '没有或很少时间' },
      { value: 3, label: '小部分时间' },
      { value: 2, label: '相当多时间' },
      { value: 1, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '6. 我与异性密切接触时和以往一样感到愉快。',
    options: [
      { value: 4, label: '没有或很少时间' },
      { value: 3, label: '小部分时间' },
      { value: 2, label: '相当多时间' },
      { value: 1, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '7. 我发觉我的体重在下降。',
    options: [
      { value: 1, label: '没有或很少时间' },
      { value: 2, label: '小部分时间' },
      { value: 3, label: '相当多时间' },
      { value: 4, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '8. 我有便秘的苦恼。',
    options: [
      { value: 1, label: '没有或很少时间' },
      { value: 2, label: '小部分时间' },
      { value: 3, label: '相当多时间' },
      { value: 4, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '9. 我心跳比平常快。',
    options: [
      { value: 1, label: '没有或很少时间' },
      { value: 2, label: '小部分时间' },
      { value: 3, label: '相当多时间' },
      { value: 4, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '10. 我无缘无故地感到疲乏。',
    options: [
      { value: 1, label: '没有或很少时间' },
      { value: 2, label: '小部分时间' },
      { value: 3, label: '相当多时间' },
      { value: 4, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '11. 我的头脑跟平常一样清楚。',
    options: [
      { value: 4, label: '没有或很少时间' },
      { value: 3, label: '小部分时间' },
      { value: 2, label: '相当多时间' },
      { value: 1, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '12. 我觉得经常做的事情并没有困难。',
    options: [
      { value: 4, label: '没有或很少时间' },
      { value: 3, label: '小部分时间' },
      { value: 2, label: '相当多时间' },
      { value: 1, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '13. 我觉得不安而平静不下来。',
    options: [
      { value: 1, label: '没有或很少时间' },
      { value: 2, label: '小部分时间' },
      { value: 3, label: '相当多时间' },
      { value: 4, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '14. 我对将来抱有希望。',
    options: [
      { value: 4, label: '没有或很少时间' },
      { value: 3, label: '小部分时间' },
      { value: 2, label: '相当多时间' },
      { value: 1, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '15. 我比平常容易生气激动。',
    options: [
      { value: 1, label: '没有或很少时间' },
      { value: 2, label: '小部分时间' },
      { value: 3, label: '相当多时间' },
      { value: 4, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '16. 我觉得作出决定是容易的。',
    options: [
      { value: 4, label: '没有或很少时间' },
      { value: 3, label: '小部分时间' },
      { value: 2, label: '相当多时间' },
      { value: 1, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '17. 我觉得自己是个有用的人，有人需要我。',
    options: [
      { value: 4, label: '没有或很少时间' },
      { value: 3, label: '小部分时间' },
      { value: 2, label: '相当多时间' },
      { value: 1, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '18. 我的生活过得很有意思。',
    options: [
      { value: 4, label: '没有或很少时间' },
      { value: 3, label: '小部分时间' },
      { value: 2, label: '相当多时间' },
      { value: 1, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '19. 我认为如果我死了，别人会生活得更好些。',
    options: [
      { value: 1, label: '没有或很少时间' },
      { value: 2, label: '小部分时间' },
      { value: 3, label: '相当多时间' },
      { value: 4, label: '绝大部分或全部时间' }
    ]
  },
  {
    text: '20. 平常感兴趣的事我仍然照样感兴趣。',
    options: [
      { value: 4, label: '没有或很少时间' },
      { value: 3, label: '小部分时间' },
      { value: 2, label: '相当多时间' },
      { value: 1, label: '绝大部分或全部时间' }
    ]
  }
]
