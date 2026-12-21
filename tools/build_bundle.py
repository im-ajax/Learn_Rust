"""ex/ আর ex_en/-এর সব উদাহরণ আর আসল আউটপুট একটি করে bundle.js-এ ভরে।
এতে file:// থেকে খুললেও (fetch ছাড়াই) কোড লোড হয়।
ব্যবহার: python3 tools/build_bundle.py"""
import json, os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = json.load(open(os.path.join(root, 'ex', 'out.json'), encoding='utf-8'))
for d in ('ex', 'ex_en'):
    code = {}
    for f in sorted(os.listdir(os.path.join(root, d))):
        if f.endswith(('.rs', '.txt')):
            code[f] = open(os.path.join(root, d, f), encoding='utf-8').read()
    js = '/* স্বয়ংক্রিয়ভাবে তৈরি: tools/build_bundle.py */\nwindow.EXB = ' + json.dumps({'code': code, 'out': out}, ensure_ascii=False, separators=(',', ':')) + ';\n'
    open(os.path.join(root, d, 'bundle.js'), 'w', encoding='utf-8').write(js)
    print(d, len(code), 'files', len(js) // 1024, 'KB')
